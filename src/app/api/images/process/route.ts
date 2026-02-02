import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("image") as File;

        if (!file) {
            return NextResponse.json({ error: "No image provided" }, { status: 400 });
        }

        if (!file.type.startsWith("image/")) {
            return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
        }

        if (file.size > 10 * 1024 * 1024) {
            return NextResponse.json({ error: "File too large (10MB max)" }, { status: 400 });
        }

        const forwardData = new FormData();
        forwardData.append("image", file);

        const response = await fetch(`${BACKEND_URL}/api/images/process`, {
            method: "POST",
            body: forwardData,
        });

        if (!response.ok) {
            const err = await response.json();
            return NextResponse.json(
                { error: err.message || "Image processing failed" },
                { status: response.status }
            );
        }

        const data = await response.json();

        return NextResponse.json(
            {
                message: "Image processed successfully",
                url: data.url,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
