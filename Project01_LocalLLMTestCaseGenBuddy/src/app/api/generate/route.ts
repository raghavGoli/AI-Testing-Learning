import { NextRequest, NextResponse } from "next/server";
import { generateTestCases, LLMRequestPayload } from "@/lib/llm-service";

export async function POST(req: NextRequest) {
    try {
        const body: LLMRequestPayload = await req.json();

        if (!body.requirements || !body.provider || !body.model) {
            return NextResponse.json({ error: "Missing required fields (requirements, provider, model)" }, { status: 400 });
        }

        const testCasesMarkdown = await generateTestCases(body);

        return NextResponse.json({ result: testCasesMarkdown });

    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "An error occurred during LLM API processing." },
            { status: 500 }
        );
    }
}
