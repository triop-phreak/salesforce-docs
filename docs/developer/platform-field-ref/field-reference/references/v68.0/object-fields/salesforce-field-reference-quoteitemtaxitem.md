---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29e22f2f129d7bdaaeb83017b388731247b2692abd5485e982ded7cba2f96ab4
title: QuoteItemTaxItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quoteitemtaxitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quoteitemtaxitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a31e840f8ff297f1fdc2bbbf0d2f38f8c68e96622b6fc0c5af1ad7b92b5fed69
products:
  - Salesforce Platform
---

# QuoteItemTaxItem

The tax that is applied to a quote line item. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteItemTaxItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quoteitemtaxitem.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Quote Item Tax Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Tax Name|string| |255| | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`Rate`|Rate|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEffectiveDate`|Effective Date|date| | | | |
|`Type`|Type|picklist| |255| | |

