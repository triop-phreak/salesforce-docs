---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19cb76e95f6176291aaf7406bcd3b9fd1a04dbcfd6e801c8b74bebc2415bdf86
title: ReturnOrderItemTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-returnorderitemtax.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-returnorderitemtax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0d02076dfc18b02ee7e8cd22b487dc2688fb0912d43e0bbc3ddef7c1bcc0a27
products:
  - Salesforce Platform
---

# ReturnOrderItemTax

Represents the tax on a return order line item or return order item adjustment. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReturnOrderItemTax](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderitemtax.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Return Order Item Tax ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemTaxLineItemSummaryId`|Order Product Tax Line Item Summary ID|reference| |18| | |
|`Rate`|Rate|percent| | |5|2|
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderItemAdjustmentId`|Return Order Item Adjustment ID|reference| |18| | |
|`ReturnOrderItemTaxNumber`|Return Order Item Tax Number|string| |255| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxEffectiveDate`|Tax Effective Date|date| | | | |
|`Type`|Type|picklist| |255| | |

