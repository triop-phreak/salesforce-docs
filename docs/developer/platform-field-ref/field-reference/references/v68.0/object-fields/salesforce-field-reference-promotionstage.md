---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ccbb5f3e0abd5e29afa9dc0f59009d9bdf8ad428834ad4d37eadaf14fd5a262
title: PromotionStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionstage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f61a25d91aa5f5e0a2fd61ea0e8544ae220aed8509c8254bc2f0740ec50aad
products:
  - Salesforce Platform
---

# PromotionStage

Represents a stage in a referral promotion. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromotionStage in the *Global Promotions Management Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`Configuration`|Configuration|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Promotion Stage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`ReferredPartyJournalSubTypeId`|Journal Subtype ID|reference| |18| | |
|`ReferrerJournalSubTypeId`|Journal Subtype ID|reference| |18| | |
|`SequenceNumber`|Sequence Number|int|4| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

