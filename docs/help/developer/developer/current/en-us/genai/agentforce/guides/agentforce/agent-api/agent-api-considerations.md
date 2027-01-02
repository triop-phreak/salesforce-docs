---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0ed8b8b4b25be07211bd782e2cb4cadc138ed0734777e7439efbc289b1f6d4
title: Agent API Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-api/agent-api-considerations.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeeff0bfbe086ee8bca0faf18e457b49396c154c2c16f106df7cefadce3f8996
products:
  - Agentforce
---
# Agent API Considerations

Review these considerations before you use the Agent API.

## Supported Agent Types

The Agent API isn’t supported for agents of type “Agentforce (Default)”.

## Usage and Billing

Agent API usage impacts credit consumption as described in the following Salesforce help topic: [Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm).

## API Timeout

The Agent API has a 120-second timeout. When a call times out, you receive an HTTP 500 response.

## Government Cloud

If your org is on Government Cloud, use `api.gov.salesforce.com` as the base endpoint for all Agent API requests instead of `api.salesforce.com`. The path and request format are otherwise identical to the standard endpoint. For example, to start a session, use `https://api.gov.salesforce.com/einstein/ai-agent/v1/agents/{AGENT_ID}/sessions`.

## See Also

- [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md)
- [Agent API Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md)
- [Agent API Troubleshooting](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-troubleshooting.md)
- [Agent API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/agent-api?meta=summary)
