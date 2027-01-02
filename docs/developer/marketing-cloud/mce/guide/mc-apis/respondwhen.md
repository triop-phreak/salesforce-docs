---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cedfb3e5489d4db1ae9fd97f81af4848664f35108b7df2c3f779359c3f9f6a0d
title: RespondWhen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/respondwhen.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1349758405bd5da0fed2864d83cfd4626f228d025e7f74b57f80e6ca11e5413d
products:
  - Marketing Cloud Engagement
---
# RespondWhen

The RespondWhen object sends a response via email or HTTP post for an asynchronous call. You can send to separate URLs for different actions as necessary.

| Name                     | Data Type   | Description                                                                                                      |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `Always`                 | Enumeration | Specifies that a response is always sent, whether the processing completes successfully or with an error status. |
| `Never`                  | Enumeration | Specifies that a response is never sent for an asynchronous process.                                             |
| `OnCallComplete`         | Enumeration | Specifies that a response is sent when an asynchronous call is complete.                                         |
| `OnConversationComplete` | Enumeration | Specifies that a response is sent when an asynchronous conversation is complete.                                 |
| `OnConversationError`    | Enumeration | Specifies that a response is sent when an asynchronous conversation returns an error.                            |
| `OnError`                | Enumeration | Specifies that a response is sent when an asynchronous process returns an error.                                 |
