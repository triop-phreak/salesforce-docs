---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fd9da5fa327eed2346b87f95170a17939b0bfa634053c639f863969aeb0605b
title: OrgEmailAddressSecurity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgemailaddresssecurity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgemailaddresssecurity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48a55effb9f6017515b7baba3418fb50b535ef2af8a0e66d5bbd1bfab74a18c2
products:
  - Salesforce Platform
---

# OrgEmailAddressSecurity

Defines the assignment of a user profile to an org-wide email address. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrgEmailAddressSecurity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgemailaddresssecurity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Organization Email Address Security ID|id| |18| | |
|`OrgWideEmailAddressId`|Organization-wide From Email Address ID|reference| |18| | |
|`ParentId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

