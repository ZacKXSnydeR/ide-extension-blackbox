import { LLMOptions } from "../../index.js";

import OpenAI from "./OpenAI.js";

class Blackbox extends OpenAI {
    static providerName = "blackbox";
    static defaultOptions: Partial<LLMOptions> = {
        apiBase: "https://api.blackbox.ai/",
        model: "blackboxai/openai/gpt-4o",
    };

    // Model name mapping for convenience
    private static modelConversion: { [key: string]: string } = {
        "gpt-4o": "blackboxai/openai/gpt-4o",
        "gpt-4o-mini": "blackboxai/openai/gpt-4o-mini",
        "gpt-5": "blackboxai/openai/gpt-5",
        "claude-sonnet-4": "blackboxai/anthropic/claude-sonnet-4",
        "claude-3.7-sonnet": "blackboxai/anthropic/claude-3.7-sonnet",
        "gemini-2.5-pro": "blackboxai/google/gemini-2.5-pro",
        "gemini-2.5-flash": "blackboxai/google/gemini-2.5-flash",
        "deepseek-v3": "blackboxai/deepseek/deepseek-chat",
        "deepseek-r1": "blackboxai/deepseek/deepseek-r1",
        "llama-4": "blackboxai/meta-llama/llama-4-maverick",
        "llama-3.3-70b": "blackboxai/meta-llama/llama-3.3-70b-instruct",
        "qwen3-max": "blackboxai/qwen/qwen3-max",
        "qwen3-coder": "blackboxai/qwen/qwen3-coder",
        "grok-4": "blackboxai/x-ai/grok-4",
        "grok-3": "blackboxai/x-ai/grok-3",
        "mistral-large": "blackboxai/mistralai/mistral-large",
        "codestral": "blackboxai/mistralai/codestral-2508",
    };

    protected _convertModelName(model: string): string {
        return Blackbox.modelConversion[model] ?? model;
    }
}

export default Blackbox;
