---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e15895d65ec6ba6ac024a7e0925b12fa09894d86a021a4204e5ee573d1dd360
title: Request Headers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-required-headers.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-required-headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45fefd76085e325fdda33e57d9cfd1ff0fb97934800390b33f65a457e48b01fb
products:
  - Service Cloud
---



# Request Headers

Each Chat REST API resource requires one or more headers to make a request.

**note:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).


Not all resources require all of the available request headers. Each resource indicates which headers are required to make a request.

The following headers are available:

|Header Syntax|Description|
|-------------|-----------|
|`X-LIVEAGENT-API-VERSION`|The Salesforce API version for the request.|
|`X-LIVEAGENT-AFFINITY`|The system-generated ID used to identify the Chat session on the Chat servers. This affinity token is included in the [response body of the `SessionId` request](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-response-bodies.md#sessionid).|
|`X-LIVEAGENT-SESSION-KEY`|The unique ID associated with your Chat session. Your session key shouldn’t be shared or sent over insecure channels, as it allows access to potentially sensitive chat information.|
|`X-LIVEAGENT-SEQUENCE`|The sequence of messages you have sent to the Chat server to help the Chat server avoid processing duplicate messages. This number should be increased by one with every new request.|

