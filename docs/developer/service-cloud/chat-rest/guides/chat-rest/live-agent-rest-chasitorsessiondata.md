---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1077a8ab549fcef55bfbfda16f2305e0240076deeec761c0d19fbfdb44ab5f9
title: ChasitorSessionData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-chasitorsessiondata.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorsessiondata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 383276c49a0babcec78c67aae55efa5c8e3883c41b1b0d653aad5b625fa115d5
products:
  - Service Cloud
---

# ChasitorSessionData

Returns the current chat session data for the chat visitor. This request is used to restore the session data for a chat visitor's chat session after a ReconnectSessionrequest is sent.

The ChasitorSessionData request is the first message sent after a ReconnectSession request is delivered.

**note:** No messages should be sent after a 503 status code is encountered until this message is processed.

This resource is available in API versions 29.0 and later.

## Response body

ChasitorSessionData request

**See Also**  


-   [ReconnectSession](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-reconnectsession.md)
-   [Status Codes and Error Responses](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-error-codes.md)

