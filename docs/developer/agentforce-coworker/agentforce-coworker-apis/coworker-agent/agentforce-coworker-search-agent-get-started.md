---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42dfd3cfe3aa555735c3c9d729ec611a1174d6b72f1a558883be640a811829aa
title: Get Started with Coworker Agent API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/coworker-agent/agentforce-coworker-search-agent-get-started.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81c2dd5cc06dbefba6ddbb446e0ff688c4166080f70644bceac59152e4dfe8cc
products:
  - Agentforce
---
# Get Started with Coworker Agent API

> **Note:** Coworker Agent API is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Authenticate, get the Coworker Agent ID, and open a session. Later requests use the `sessionId` from this call.

## Authenticate

Don't use mTLS. Pass an access token as a bearer token on every Agent API request.

```http
Authorization: Bearer {ACCESS_TOKEN}
```

Set `bypassUser` to `false` when you open a session so the agent runs as the user on the token.

Agent API requests use an OAuth access token from an External Client App. See Get Started with Agent API to create the app.

What's specific to Coworker:

- Turn on Issue JSON Web Token (JWT)-based access tokens for named users.
- Scopes: `api`, `refresh_token`, `chatbot_api`, `sfap_api`.
- Get the token with a flow that runs as the end user, such as the web server flow. Don't use the client credentials flow: the agent would run as the Run As user, not your user.
- Request the token from your My Domain URL, not the Lightning domain.

Pass the token as `Authorization: Bearer {ACCESS_TOKEN}`, and set `bypassUser` to `false` or omit it. `true` returns `400 Invalid user ID provided`.

## Get the Agent ID

Query the org for the active Coworker Agent. `BotDefinitionId` is the `AGENT_ID`. An empty result means the agent has no active version and can't open sessions.

```sql
SELECT BotDefinitionId, BotDefinition.DeveloperName
FROM BotVersion
WHERE Status = 'Active'
  AND BotDefinition.DeveloperName = 'SearchAgent'
LIMIT 1
```

## Open a Session

```http
POST https://api.salesforce.com/einstein/ai-agent/v1/agents/{AGENT_ID}/sessions
Authorization: Bearer {ACCESS_TOKEN}
Content-Type: application/json

{
  "externalSessionKey": "{RANDOM_UUID}",
  "instanceConfig": {
    "endpoint": "https://{MY_DOMAIN}"
  },
  "streamingCapabilities": {
    "chunkTypes": ["LightningChunk"]
  },
  "bypassUser": false
}
```

| Field                              | Description                                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `externalSessionKey`               | UUID you generate. Use it to trace the conversation in event logs.                                      |
| `instanceConfig.endpoint`          | My Domain URL, such as `https://example.my.salesforce.com`.                                             |
| `streamingCapabilities.chunkTypes` | Set to `["LightningChunk"]` to receive streaming message events. Omit it for synchronous messages only. |
| `bypassUser`                       | `false` runs as the user on the token.                                                                  |

```json
{
  "sessionId": "57904eb6-5352-4c5e-adf6-5f100572cf5d",
  "_links": {
    "messages": {
      "href": "https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}/messages"
    },
    "messagesStream": {
      "href": "https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}/messages/stream"
    },
    "session": {
      "href": "https://api.salesforce.com/einstein/ai-agent/v1/agents/{AGENT_ID}/sessions"
    },
    "end": { "href": "https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}" }
  },
  "messages": [{ "id": "a133c185-73a7-4adf-b6d9-b7fd62babb4e", "type": "Inform" }]
}
```

Keep `sessionId` for message and end-session requests.

## See Also

- [Send Messages](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-messages.md)
- [End a Session](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-end-session.md)
- [Errors](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-errors.md)
