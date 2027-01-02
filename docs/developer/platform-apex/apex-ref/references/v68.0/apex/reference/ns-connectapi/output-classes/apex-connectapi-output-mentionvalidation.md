---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96068cb99d92c0f3402e4f33b3a0b293be67321fcdc8e2c7b47a605adfdc469c
title: ConnectApi.MentionValidation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mentionvalidation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mentionvalidation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b28c5a0f39f8c52ff5c11a39832ebf625cba02c67c0c6cc7527ee73d161102
products:
  - Salesforce Platform
---

# ConnectApi.MentionValidation

Information about whether a proposed mention is valid for the context user.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`recordId`|String|The ID of the mentioned record.|29.0|
|`validationStatus`|`ConnectApi.​MentionValidation​Status` Enum|Type of validation error for a proposed mention, if any.<ul><li>`Disallowed`—The proposed mention is invalid and is rejected because the context user is trying to mention something that is not allowed. For example, a user who is not a member of a private group is trying to mention the private group.</li><li>`Inaccessible`—The proposed mention is allowed, but the user or record being mentioned isn’t notified. They don't have access to the parent record that’s being discussed.</li><li>`Ok`—There is no validation error for this proposed mention.</li></ul>|29.0|

**See Also**  


-   [ConnectApi.MentionValidations](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-mentionvalidations.md)

