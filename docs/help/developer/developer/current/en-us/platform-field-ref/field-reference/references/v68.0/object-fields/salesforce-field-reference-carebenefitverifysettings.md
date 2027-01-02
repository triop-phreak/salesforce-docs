---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f21bb4d2ca5626ed10b0897fff662f525689c26480ff8fcd55476ad81cc91c6e
title: CareBenefitVerifySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carebenefitverifysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carebenefitverifysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7014aabbce72a5c006e3ed978b3cfecb999d5a2865dc9cf1f97ef9ada22fb9d0
products:
  - Salesforce Platform
---

# CareBenefitVerifySettings

Configuration settings for benefit verification requests.

For more information, see CareBenefitVerifySettings in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CodeSetType`|Code Set Type|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultNpi`|Default NPI|string| |80| | |
|`DeveloperName`|Name|string| |80| | |
|`GeneralPlanServiceTypeCode`|General Plan Service Type Code|string| |80| | |
|`Id`|Care Benefit Verification Settings ID|id| |18| | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OrganizationName`|Organization Name|string| |80| | |
|`ServiceApexClassId`|Class ID|reference| |18| | |
|`ServiceNamedCredentialId`|Named Credential ID|reference| |18| | |
|`ServiceTypeSourceSystem`|Service Type Source System|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UriPath`|Care Benefit Verification URI Path|textarea| |2048| | |

