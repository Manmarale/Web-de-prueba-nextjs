import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

type ContactPayload = {
    name: string;
    email: string;
    message: string;
};

export const runtime = "nodejs";

export async function POST(request: Request) {
    try {
        const connectionString =
            process.env.DATABASE_URL ?? process.env.POSTGRES_URL;

        if (!connectionString) {
            return NextResponse.json(
                { error: "Falta configurar DATABASE_URL o POSTGRES_URL en .env.local" },
                { status: 500 }
            );
        }

        const { name, email, message } = (await request.json()) as ContactPayload;

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return NextResponse.json(
                { error: "Faltan campos requeridos" },
                { status: 400 }
            );
        }

        const sql = neon(connectionString);

        await sql`
            CREATE TABLE IF NOT EXISTS contacts (
                id SERIAL PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
        `;

        const result = (await sql`
            INSERT INTO contacts (name, email, message)
            VALUES (${name.trim()}, ${email.trim()}, ${message.trim()})
            RETURNING id
        `) as Array<{ id: number }>;

        return NextResponse.json({ id: result[0]?.id }, { status: 201 });
    } catch (error) {
        console.error("Error al guardar el contacto:", error);
        return NextResponse.json(
            { error: "Error al guardar el contacto" },
            { status: 500 }
        );
    }
}