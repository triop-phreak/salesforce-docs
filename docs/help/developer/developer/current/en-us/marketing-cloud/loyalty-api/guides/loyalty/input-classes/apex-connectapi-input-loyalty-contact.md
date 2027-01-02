---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eae4c0de2ef2bcc2b19da84094fdad07b3192d1ba8a2f89ac2559abe073ac62
title: ConnectApi.MemberContactInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/input-classes/apex-connectapi-input-loyalty-contact.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-input-loyalty-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 372318cf0b77dba5a22c949e60ec2c91e4ae040f67634ac9393fc08d4fb853e7
products:
  - Loyalty Management
---

# ConnectApi.MemberContactInput

Input representation of the loyalty member contact.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalContact​FieldValues`|Map\<String, String>|The additional attributes that must be saved in the person account.|Optional|55.0|
|`allowDuplicate​Records`|Boolean|Indicates whether a duplicate record can be created for a member when an existing person account record already exists (`true`) or not (`false`).|Optional|55.0|
|`email`|String|The email ID of the contact.|Optional|55.0|
|`firstName`|String|The first name of the contact.|Optional|55.0|
|`lastName`|String|The last name of the contact.|Required|55.0|

