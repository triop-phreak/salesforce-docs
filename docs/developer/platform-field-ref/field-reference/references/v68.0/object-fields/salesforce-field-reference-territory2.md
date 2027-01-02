---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dadbfde8522c753cf417e4f2b3ba2356c5404c6b0f635bbca8061db8074aa1d
title: Territory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a74d85069e11f10ccfb7196187b236d19e20d248c550add62c82d4f75defa95
products:
  - Salesforce Platform
---

# Territory2

Represents a sales territory. Available if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountAccessLevel`|Account Access Level|picklist| |40| | |
|`CaseAccessLevel`|Case Access Level|picklist| |40| | |
|`ContactAccessLevel`|Contact Access Level|picklist| |40| | |
|`Description`|Territory Description|string| |1000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ForecastUserId`|User ID|reference| |18| | |
|`Id`|Territory ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Territory Label|string| |80| | |
|`OpportunityAccessLevel`|Opportunity Access Level|picklist| |40| | |
|`ParentTerritory2Id`|Parent Territory ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2ModelId`|Territory Model ID|reference| |18| | |
|`Territory2TypeId`|Territory Type ID|reference| |18| | |

