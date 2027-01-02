---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 595fd095af78825446e8aa51fe29cde0e130833945018369b5dd43eb6288864e
title: Check the API Health Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/check-the-api-health-status-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/check-the-api-health-status-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 308e2404d099edfbfa164280b559bcce712b53162ac58853a484cb85d3c5db22
products:
  - Salesforce Platform
---
# Check the API Health Status

At any time, the client can call this endpoint to query the status of the bot API.

```http
https://<HOST-URL>/status
```

Here’s an example of calling this endpoint.

```bash
curl https://runtime-api-na-east.prod.chatbots.sfdc.sh/status
```

Here’s an example of the response. If the API is running and in good health, the status is `UP`, otherwise it’s `DOWN`.

```json
{
    "status": "UP"
}
```
