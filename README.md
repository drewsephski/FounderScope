<div align="center">
<a href="https://voltagent.dev/">
<img width="1800" alt="435380213-b6253409-8741-462b-a346-834cd18565a9" src="https://github.com/user-attachments/assets/452a03e7-eeda-4394-9ee7-0ffbcf37245c" />
</a>

<br/>
<br/>

<div align="center">
    <a href="https://voltagent.dev">Home Page</a> |
    <a href="https://voltagent.dev/docs/">Documentation</a> |
    <a href="https://github.com/voltagent/voltagent/tree/main/examples">Examples</a> |
    <a href="https://s.voltagent.dev/discord">Discord</a> |
    <a href="https://voltagent.dev/blog/">Blog</a>
</div>
</div>

<br/>

<div align="center">
    <strong>FounderScope is an AI-powered market intelligence platform for startup founders and entrepreneurs.</strong><br>
Transform data into strategic advantage with real-time market insights and competitive analysis.
    <br />
    <br />
</div>

<div align="center">
    
[![npm version](https://img.shields.io/npm/v/@voltagent/core.svg)](https://www.npmjs.com/package/@voltagent/core)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.0-4baaaa.svg)](CODE_OF_CONDUCT.md)
[![Discord](https://img.shields.io/discord/1361559153780195478.svg?label=&logo=discord&logoColor=ffffff&color=7389D8&labelColor=6A7EC2)](https://s.voltagent.dev/discord)
[![Twitter Follow](https://img.shields.io/twitter/follow/voltagent_dev?style=social)](https://twitter.com/voltagent_dev)
    
</div>

<br/>

<div align="center">
<a href="https://voltagent.dev/">
<img width="896" alt="VoltAgent Schema" src="https://github.com/user-attachments/assets/f0627868-6153-4f63-ba7f-bdfcc5dd603d" />
</a>

</div>

## FounderScope: AI-Powered Market Intelligence

FounderScope is an AI-powered market intelligence platform designed specifically for startup founders and entrepreneurs. It provides real-time market research, competitive analysis, and strategic insights to help founders make data-driven decisions. From market opportunity identification to competitor analysis and growth strategy recommendations, FounderScope delivers actionable intelligence that accelerates startup success.

## Try Example

```bash
npm create founderscope-app@latest -- --example with-nextjs
```

## Setup

### Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your API keys to `.env`:
   ```bash
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   # Optional: for enhanced web search
   # SERPER_API_KEY=your_serper_api_key_here
   ```

3. Get your OpenRouter API key from: https://openrouter.ai/keys
   - **Free Tier Available:** OpenRouter provides free access to many models including Grok-4 Fast
   - **Tool Calling Support:** Using `x-ai/grok-4-fast:free` for full agent functionality
   - **No Credit Card Required:** Start with free models immediately

   **Alternative Free Models with Tool Support:**
   - `anthropic/claude-3-haiku:free` - Fast and capable (when available)
   - `google/gemma-7b-it:free` - Google's efficient model
   - `mistralai/mistral-7b-instruct:free` - Good performance

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the market research agent in action.
