---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46d33f88456aaf7f6774ef37cfdf867a151d02db3f9634ea5de54785022a8ef4
title: ConnectApi.MentionCompletion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mention-completion.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mention-completion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35b6f5ccb4af02d9d8dab92ed2dee8193f6d09b0d4a12fbab79e802c065b0345
products:
  - Salesforce Platform
---

# ConnectApi.MentionCompletion

Information about a record that could be used to @mention a user or group.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`additionalLabel`|String|If one exists, an additional label for the record represented by this completion, for example, “(Customer)” or “(Acme Corporation)”.|29.0|
|`description`|String|A description of the record represented by this completion.|29.0|
|`name`|String|The name of the record represented by this completion. The name is localized, if possible.|29.0|
|`outOfOffice`|[`ConnectApi.OutOfOffice`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-out-of-office.md)|If the record represented by this completion is a user, an additional out-of-office message, if one exists, for the user.|40.0|
|`photoUrl`|String|A URL to the photo or icon of the record represented by this completion.|29.0|
|`recordId`|String|The ID of the record represented by this completion.|29.0|
|`userType`|`ConnectApi.​UserType` Enum|If the record represented by this completion is a user, this value is the user type associated with that user; otherwise the value is `null`.<br/>One of these values:<br/><ul><li>`ChatterGuest`—User is an external user in a private group.</li><li>`ChatterOnly`—User is a Chatter Free customer.</li><li>`Guest`—User is unauthenticated.</li><li>`Internal`—User is a standard org member.</li><li>`Portal`—User is an external user in an Experience Cloud site.</li><li>`System`—User is Chatter Expert or a system user.</li><li>`Undefined`—User is a user type that is a custom object.</li></ul>|30.0|

**See Also**  


-   [ConnectApi.MentionCompletionPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-mention-completion-page.md)

