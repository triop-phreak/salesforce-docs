---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7ec287db1f44d512f28c0f6401665fa7161e7ac59af96e8b23e2ded355ace42
title: UserLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67e16b2e31961738ba7db000e222eba9bc0f757c6134f70d0bd08b1583fea54d
products:
  - Salesforce Platform
---

# UserLicense

Represents a user license in your organization. A user license entitles a user to specific functionality and determines the profiles and permission sets available to the user.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserLicense](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userlicense.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User License ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LicenseDefinitionKey`|License Def. ID|string| |40| | |
|`MasterLabel`|Master Label|string| |80| | |
|`Name`|Name|string| |40| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLicenses`|Total Licenses|int|9| | | |
|`UsedLicenses`|Used Licenses|int|9| | | |
|`UsedLicensesLastUpdated`|Used Licenses Last Updated|datetime| | | | |

