---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1e73d5425bd3c65ece62bb97a36ca14d0af5810452a10b210b4896cfff157e0
title: ConnectApi.EmailMessageCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-email-message-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-email-message-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c079b6826d989414164c3ef3548a07a10fc25e6482033f978fa024306ba07f3b
products:
  - Salesforce Platform
---

# ConnectApi.EmailMessageCapability

If a feed element has this capability, it has an email message from a case.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attachments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EmailAttachment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-email-attachment.md)>|Attachments in the email message.|36.0|
|`automationType`|String|Automation type of the email message.<ul><li>`aiAssisted`—The email message was created with the assistance of AI.</li><li>`aiAutomated`—The email message was created automatically by AI.</li></ul>|63.0|
|`bccAddresses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EmailAddress`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailaddress.md)>|BCC addresses for the email message.|36.0|
|`body`|String|Body of the email message.|36.0|
|`ccAddresses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EmailAddress`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailaddress.md)>|CC addresses for the email message.|36.0|
|`direction`|[`ConnectApi.​EmailMessageDirection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiemailmessagedirection)|Direction of the email message. Values are:<ul><li>`Inbound`—An inbound message (sent by a customer).</li><li>`Outbound`—An outbound message (sent to a customer by a support agent).</li></ul>|32.0|
|`emailMessageId`|String|ID of the email message.|32.0|
|`emailSize`|[`ConnectApi.​EmailMessageSize`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiemailmessagesize)|Size of a case’s email message HTML body.<ul><li>`Large`—`UseLargeHtmlBody` permission is set, HTML body exceeds 131K characters, and HTML email display is enabled.</li><li>`Normal`—Email message doesn’t meet the `Large` criteria.</li></ul>|66.0|
|`fromAddress`|[`ConnectApi.EmailAddress`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailaddress.md)|From address for the email message.|36.0|
|`htmlExpand​EmailThread`|Integer|Start location of previous email thread.|47.0|
|`isRichText`|Boolean|Indicates whether the body of the email message is in rich text format.|36.0|
|`status`|[`ConnectApi.​EmailMessageStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiemailmessagestatus)|Status of an email message on a case. Values are:<ul><li>`DraftStatus`</li><li>`ForwardedStatus`</li><li>`NewStatus`</li><li>`ReadStatus`</li><li>`RepliedStatus`</li><li>`SentStatus`</li></ul>|47.0|
|`subject`|String|Subject of the email message.|32.0|
|`textBody`|String|Body of the email message. **Important:** In version 36.0 and later, use the `body` property.|32.0–35.0|
|`toAddresses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​EmailAddress`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailaddress.md#connectapiemailaddress)>|To addresses of the email message.|32.0|
|`totalAttachments`|Integer|Total number of attachments in the email message.|38.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

