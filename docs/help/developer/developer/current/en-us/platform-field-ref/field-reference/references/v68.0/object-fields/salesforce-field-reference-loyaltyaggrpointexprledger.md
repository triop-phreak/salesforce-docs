---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 154afa8f881e84b9998f76b15294d222fa44899007fa872a14fdea02c3a310be
title: LoyaltyAggrPointExprLedger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyaggrpointexprledger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyaggrpointexprledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3a19991f92a3f7522335965a7721e5d28188c8c4e598d958a086e82e06e2651
products:
  - Salesforce Platform
---

# LoyaltyAggrPointExprLedger

Represents information about non-qualifying currency points that expire based on a fixed model tier group. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyAggrPointExprLedger in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`ExpirationPoints`|Expiration Points|double| | |18|4|
|`Id`|Loyalty Aggregated Point Expiration Ledger ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |30| | |
|`PointsStatus`|Points Status|picklist| |40| | |
|`RedeemedPoints`|Redeemed Points|double| | |18|4|
|`SystemModstamp`|System Modstamp|datetime| | | | |

