import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { provider, model, apiKey, baseUrl } = body;

        if (!provider || !model) {
            return NextResponse.json({ error: "Provider and model are required." }, { status: 400 });
        }

        let endpoint = "";
        let headers: Record<string, string> = { "Content-Type": "application/json" };
        let requestBody: any = {};

        switch (provider) {
            case "ollama":
            case "lmstudio": {
                // Ensure we hit the standard /v1/models endpoint for compatibility
                let base = (baseUrl || "http://localhost:11434/v1").replace(/\/+$/, "");

                // If the user's base URL already includes /v1, don't duplicate it.
                // LM Studio API defaults to /v1/models for testing connection status
                if (!base.endsWith('/v1')) {
                    if (base.endsWith('/v1/chat/completions')) {
                        base = base.replace(/\/chat\/completions$/, '');
                    } else if (base.endsWith('/chat')) {
                        base = base.replace(/\/chat$/, '');
                    }
                }

                endpoint = base + "/models";
                if (apiKey) headers["Authorization"] = "Bearer " + apiKey;
                break;
            }
            case "groq": {
                endpoint = "https://api.groq.com/openai/v1/models";
                headers["Authorization"] = "Bearer " + (apiKey || "");
                break;
            }
            case "openai": {
                endpoint = "https://api.openai.com/v1/models";
                headers["Authorization"] = "Bearer " + (apiKey || "");
                break;
            }
            case "anthropic": {
                // Anthropic doesn't have a /models endpoint, so we send a minimal request
                endpoint = "https://api.anthropic.com/v1/messages";
                headers["x-api-key"] = apiKey || "";
                headers["anthropic-version"] = "2023-06-01";
                requestBody = {
                    model: model,
                    messages: [{ role: "user", content: "Hi" }],
                    max_tokens: 1
                };
                break;
            }
            default:
                return NextResponse.json({ error: "Unsupported provider." }, { status: 400 });
        }

        const fetchOptions: RequestInit = {
            method: provider === "anthropic" ? "POST" : "GET",
            headers,
            signal: AbortSignal.timeout(10000),
        };

        if (provider === "anthropic") {
            fetchOptions.body = JSON.stringify(requestBody);
        }

        const res = await fetch(endpoint, fetchOptions);

        if (!res.ok) {
            let text = "";
            try {
                const errObj = await res.json();
                text = JSON.stringify(errObj);
            } catch (e) {
                text = await res.text();
            }
            return NextResponse.json(
                { success: false, error: "HTTP " + res.status + ": " + text.substring(0, 200) },
                { status: 200 }
            );
        }

        return NextResponse.json({ success: true, message: "Connection successful! Provider is reachable." });

    } catch (error: any) {
        const message = error.message || "Connection failed.";
        const isTimeout = message.includes("timeout") || message.includes("abort");
        const isRefused = message.includes("ECONNREFUSED") || message.includes("fetch failed");

        let friendlyMessage = message;
        if (isTimeout) friendlyMessage = "Connection timed out. Is the server running?";
        if (isRefused) friendlyMessage = "Connection refused. Check that the server is running at the specified URL.";

        return NextResponse.json({ success: false, error: friendlyMessage }, { status: 200 });
    }
}
