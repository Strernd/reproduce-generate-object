import { generateObject } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";

export async function GET() {
  try {
    const { object } = await generateObject({
      model: "deepseek/deepseek-v3.2-exp",
      schema: z.object({
        playerName: z
          .string()
          .describe(
            "A short, creative name for your game character (1-3 words max)"
          ),
      }),
      prompt: "Generate a short, creative name for a video game character",
    });
    return Response.json(object);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
