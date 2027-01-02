---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0323408c3d5732a15065170850b40cdb92ee1737b287e0d0bdbec529698fd251
title: ConnectApi.MentionValidations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mentionvalidations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mentionvalidations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b70d58d53bb6fa0e384793d01c749a84a3e994b39e55e93f7f4917954a13d56f
products:
  - Salesforce Platform
---

# ConnectApi.MentionValidations

Information about whether a set of mentions is valid for the context user.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`hasErrors`|Boolean|Indicates whether at least one of the proposed mentions has an error (`true`), or not (`false`). For example, context users can’t mention private groups they don’t belong to. If such a group is included in the list of mention validations, `hasErrors` is `true` and the group has a `validationStatus` of `Disallowed` in its mention validation.|29.0|
|`mentionValidations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.MentionValidation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mentionvalidation.md#connectapimentionvalidation)>|List of mention validation information in the same order as the provided record IDs.|29.0|

