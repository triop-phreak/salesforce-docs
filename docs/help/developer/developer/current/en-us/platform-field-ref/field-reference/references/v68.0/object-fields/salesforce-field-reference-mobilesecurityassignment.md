---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af3ae2bb96e5abfc60b2f5e10d61ff81c0df01d61a23a95776ae80f7f4b2931b
title: MobileSecurityAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mobilesecurityassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mobilesecurityassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 217c0c279b1cd56933bbc557243acb5e9acc5ef77b950a50fb3bf702f052951b
products:
  - Salesforce Platform
---

# MobileSecurityAssignment

Represents the assignment of mobile security policies to a profile. The policies apply to the Salesforce mobile app with Enhanced Mobile App Security enabled. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MobileSecurityAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mobilesecurityassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConnectedApplicationId`|Application ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Mobile Security Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

