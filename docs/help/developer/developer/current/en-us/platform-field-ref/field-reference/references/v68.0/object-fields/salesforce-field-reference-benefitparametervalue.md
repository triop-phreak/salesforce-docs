---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67af4639f14b6b0c3af2e25da5575c58dc899d6878ce2091a361b5b5c8ea7cc7
title: BenefitParameterValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitparametervalue.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitparametervalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca6f895d7e58a289f54af4081adff61ad6bb04db1fce32404ad932bd062f3a88
products:
  - Salesforce Platform
---

# BenefitParameterValue

Represents the runtime value of a parameter that's used when executing a flow for benefit action. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitParameterValue in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitActionParameterId`|Benefit Action Parameter ID|reference| |18| | |
|`BenefitId`|Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Benefit Parameter Value ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Benefit Parameter Value Name|string| |255| | |
|`ParameterValue`|Parameter Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

