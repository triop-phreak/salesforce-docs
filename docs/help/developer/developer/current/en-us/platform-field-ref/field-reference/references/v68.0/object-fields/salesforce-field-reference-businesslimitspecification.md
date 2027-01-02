---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3c4ca420b0a6185b4f48f059be2cec66a7961fbffdb26c13241a5b629637da3
title: BusinessLimitSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businesslimitspecification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businesslimitspecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49a4c7994246e4b36e4407bd04be6641dbb412fc9803a0aa7037d0f1676e7a78
products:
  - Salesforce Platform
---

# BusinessLimitSpecification

Represents a business limit and its metadata, including the context definition that maps a limit record to the limit framework. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessLimitSpecification in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextDefinitionName`|Context Definition Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Business Limit Specification ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LimitSourceRecord`|Limit Source Record|string| |255| | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

