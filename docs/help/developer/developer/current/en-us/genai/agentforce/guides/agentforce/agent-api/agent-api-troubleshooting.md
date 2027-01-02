---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0c3c2a1384613f06df0cccec54c990dc783ce329f0d668cb8f9a2cced7838c2
title: Agent API Troubleshooting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-api/agent-api-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fdebc469ae844ae4d2be5198821e1129fe293d4e38efac50a1892829844c4b6
products:
  - Agentforce
---
# Agent API Troubleshooting

Review these troubleshooting tips if you run into issues when calling the API.

## HTTP 400 Response: Bad Request

If you receive an HTTP 400 response, there's a problem with your request.

- **Message field in response contains "{VALUE} is not a valid agent ID"**. Verify that your agent ID is correct in your API request. See [Call the API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md#call-the-api).

## HTTP 401 Response: Unauthorized

If you recieve an HTTP 401 response, there's typically an authorization issue. Review [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md).

## HTTP 404 Response: Not Found

If you receive an HTTP 404 response, verify that you're using the correct token and that you're using the correct endpoint. Review [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md).
If your org is on Government Cloud, make sure you're calling `api.gov.salesforce.com` instead of `api.salesforce.com`.

## HTTP 423 Response: Session Already Locked Exception

If you receive an HTTP 423 response, verify that you don't have any requests in progress as the API only supports one request at a time. Review [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md).

## HTTP 500 Response: Internal Server Error

If you receive an HTTP 500 response, verify that you've followed the setup instructions correctly.

- **Message field in response contains "Unsupported Media Type"**. Use the correct `Content-Type` value in the header: `Content-Type: application/json`.
- **Error field in response contains "EngineConfigLookupException"**. When specifying your domain in the [start session endpoint](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md#start-session), make sure that you're using the My Domain endpoint for your org. From Setup, search for **My Domain**. Copy the value shown in the **Current My Domain URL** field.
- **Error field in response contains "HttpServerErrorException"**. Verify that you are using the correct agent ID in the endpoint. See [Get the Agent ID for an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-agent-id.md) for instructions on obtaining your agent ID.
- For other issues, review [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md).

## See Also

- [Get Started with Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.md)
- [Agent API Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-examples.md)
- [Agent API Considerations](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-considerations.md)
- [Agent API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/agent-api?meta=summary)
