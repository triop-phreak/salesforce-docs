---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e5886991caaceeb3c5e435db3b4a2fa9cf14925a7c0a92b7dfa97a54d4c52e8
title: Troubleshoot Custom Connections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/custom-connections/custom-connections-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06579fe48e873819223183b391a81b593217c22c6b5ee5c90d712fe78d2c96e1
products:
  - Agentforce
---
# Troubleshoot Custom Connections

Use this reference when your custom connection fails to deploy or the agent isn't returning properly formatted responses.

| Issue                                | Resolution                                                                                                         |
| :----------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| Invalid JSON schema                  | Verify that the `input` field in your `AiResponseFormat` contains valid, properly escaped JSON.                    |
| Missing references                   | All response formats referenced in `AiSurface` must exist as deployed `AiResponseFormat` entities.                 |
| Metadata deployment errors           | If deploying incrementally, deploy `AiResponseFormat` entities before `AiSurface` entities.                        |
| Surface type mismatch                | Ensure the `surfaceType` in `AiSurface` matches the `surfaceType` in your `plannerSurfaces` entry.                 |
| Responses are not properly formatted | Verify that your Agent API session call includes `"surfaceConfig": {"surfaceType": "Custom"}` in the request body. |

## See Also

- [Set Up a Custom Connection](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections-get-started.md)
- [Response Format Examples for Custom Connections](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections-response-formats.md)
