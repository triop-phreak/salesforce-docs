---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 996ba6b79c021f277ba27a219484e659ee6cc8746d313c0ff7df92fb291fc6c9
title: BusinessLimitPendingTrxn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businesslimitpendingtrxn.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businesslimitpendingtrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c210cb2aed57824e2b0bd5ad0198e97fc18cba5f71d8f5c2f52b16a557dba4e8
products:
  - Salesforce Platform
---

# BusinessLimitPendingTrxn

Represents transient usage records that reserve a portion of the business limit for a transaction. If the transaction fails, these reserved portions are freed up for future use. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessLimitPendingTrxn in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessLimitTrackerId`|Business Limit Tracker ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Business Limit Pending Transaction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RequestKey`|Request Key|string| |255| | |
|`ReservedUsageValue`|Reserved Usage Value|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

