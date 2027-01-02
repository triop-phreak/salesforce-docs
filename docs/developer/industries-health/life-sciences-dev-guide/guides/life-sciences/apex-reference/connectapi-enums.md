---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e852ae3ca8c3ddee8505dffdc0afd5a26604c6d9fd153a0b058dfa706499fefe
title: ConnectApi Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/connectapi-enums.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connectapi-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab59399fa2667a2fa3e1c9b76b0b39f2d631aba565cf7d912a7ab27d42f684f3
products:
  - Life Sciences
---

# ConnectApi Enums

Enums specific to the `ConnectApi` namespace.

`ConnectApi` enums inherit all properties and methods of Apex enums.

Enums are not versioned. Enum values are returned in all API versions. Clients should handle values they don't understand gracefully.

|Enum|Description|
|----|-----------|
|`ConnectApi.ContentType`|Type of content for a presentation. <ul><li>`ProviderVisit`</li><li>`ManagedEvent`</li></ul>|
|`ConnectApi.PlayerGesture`|Player gesture for a presentation. <ul><li>`TapTop`</li><li>`TapBottom`</li><li>`SwipeUp`</li><li>`SwipeDown`</li></ul>|
|`ConnectApi.SenderType`|Sender type for an email template. <ul><li>`SalesRep`</li><li>`PredefinedEmail`</li></ul>|
|`ConnectApi.ReplyToType`|Reply-to type for an email template. <ul><li>`SalesRep`</li><li>`PredefinedEmail`</li></ul>|
|`ConnectApi.AutomatedEmailContextType`|Context type for an automated email. <ul><li>`ProviderVisit`</li></ul>|
|`ConnectApi.AutomatedEmailActionType`|Action type for an automated email.<ul><li>`Create`</li><li>`Update`</li><li>`Cancel`</li></ul>|

