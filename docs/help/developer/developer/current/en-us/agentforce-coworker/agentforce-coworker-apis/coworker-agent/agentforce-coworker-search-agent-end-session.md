---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae4c93e00c18ae11ef755117ce0e295b997061de4dda67d1326d69e85d4831bb
title: End a Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/coworker-agent/agentforce-coworker-search-agent-end-session.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-end-session.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 945d6b2c591fe8cfad9198f5bd15c8da0acc9f2a6324d97b49494f001c6c855e
products:
  - Agentforce
---
# End a Session

End the Coworker Agent session when the user is done. Ending the session releases resources.

```http
DELETE https://api.salesforce.com/einstein/ai-agent/v1/sessions/{SESSION_ID}
Authorization: Bearer {ACCESS_TOKEN}
x-session-end-reason: UserRequest
```

Pass the reason in the `x-session-end-reason` header.

| Value         | Description                                   |
| ------------- | --------------------------------------------- |
| `UserRequest` | The user ended the session.                   |
| `Transfer`    | The session was handed off to another system. |
| `Expiration`  | The session expired.                          |
| `Error`       | The session ended because of an error.        |
| `Other`       | Any other reason.                             |

```json
{
  "messages": [
    {
      "id": "a133c185-73a7-4adf-b6d9-b7fd62babb4e",
      "type": "Inform"
    }
  ]
}
```

**note:** If you don't end the session, it closes after a period of inactivity.

Coworker Agent uses the standard Agent API to end a session. This page covers the end-reason header. For the shared request and response contract, see End Session.

## See Also

- [Send Messages](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-messages.md)
