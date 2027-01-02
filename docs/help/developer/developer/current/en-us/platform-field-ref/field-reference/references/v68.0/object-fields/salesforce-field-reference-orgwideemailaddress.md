---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85d489c3a97a39ef405221bd7c4fda52e533d2ae2c204a97e6a86804d230636c
title: OrgWideEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgwideemailaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgwideemailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9a80e2ecd8899a37b430777b68f8d52edb696fa7639441e57b28fe7a84e180e
products:
  - Salesforce Platform
---

# OrgWideEmailAddress

Represents an organization-wide email address for user profiles.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrgWideEmailAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgwideemailaddress.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Email Address|email| |270| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayName`|Display Name|string| |300| | |
|`Id`|Organization-wide From Email Address ID|id| |18| | |
|`IsAllowAllProfiles`|Allow All Profiles|boolean| | | | |
|`IsVerified`|Status|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Purpose`|Purpose|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

