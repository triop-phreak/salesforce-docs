---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a646dd5632607b11df45928d408eb5cf583bbdfb15e976de97454fac359fcb4
title: BuyerGroupBuyerCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-buyergroupbuyercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-buyergroupbuyercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6470756ce42d07731b39da2061e2ff99a47443c90d0fd9dc24161e3c142b9923
products:
  - Salesforce Platform
---

# BuyerGroupBuyerCriteria

Associates a buyer group that is enabled for webstores supporting multiple languages and currencies with BuyerCriteria that define those languages and currencies. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BuyerGroupBuyerCriteria](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroupbuyercriteria.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BuyerCriteriaId`|Buyer Criteria ID|reference| |18| | |
|`BuyerGroupId`|Buyer Group ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Buyer Group Buyer Criteria ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Buyer Group Buyer Criteria Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## BuyerGroupBuyerCriteriaHistory

History for tracked fields of BuyerGroupBuyerCriteria.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BuyerGroupBuyerCriteriaId`|Buyer Group Buyer Criteria ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Buyer Group Buyer Criteria History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

