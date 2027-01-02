---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7bb3d9e290dad676086d241a90c41cd6b8d98e14d8924458e0d18d7d6151c13
title: ConnectApi.MemberAccountInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/input-classes/apex-connectapi-input-loyalty-account.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-input-loyalty-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 694e84299c31ef0af82007b731400632b5441410417e2bc0707c2dd62b64f84d
products:
  - Loyalty Management
---

# ConnectApi.MemberAccountInput

Input representation of the loyalty member account.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalAccount​FieldValues`|Map\<String, String>|The additional attribute values that must be saved in the account record.|Optional|55.0|
|`allowDuplicate​Records`|Boolean|Indicates whether a duplicate member record can be created when a record with identical details already exists (`true`) or not (`false`).|Optional|55.0|
|`name`|String|The name of the account.|Required|55.0|
|`phone`|String|The phone number associated with the account.|Optional|55.0|
|`website`|String|The website associated with the account.|Optional|55.0|

