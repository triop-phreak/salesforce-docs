---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2bd365c0a93483b670bdea7c5c374f029909907045de7c384677014077270ab
title: MobileSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mobilesecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mobilesecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a232f01e4f39fe75d29cf3fb0b14c71d19a74252b5500d806399578505831fd
products:
  - Salesforce Platform
---

# MobileSecurityPolicy

Enables mobile security policies on the Salesforce mobile app with Enhanced Mobile Security. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MobileSecurityPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mobilesecuritypolicy.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Id`|Mobile Security Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Is Enabled|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MobilePlatform`|Mobile Platform|picklist| |255| | |
|`MobileSecurityAssignmentId`|Mobile Security Assignment ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RuleValue`|Rule Value|string| |255| | |
|`RuleValueType`|Rule Value Type|picklist| |255| | |
|`SeverityLevel`|Severity Level|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

