---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c80e6e5afade3454c45a605cf020e68497b632614d0ec82d63e82be9bcf4f4ea
title: LoyaltyPgmPtnrLdgrSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmptnrldgrsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmptnrldgrsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b77f07736810b0baa9ef653a675768b5fda409cfd3f8fc5b42b471c154d2524f
products:
  - Salesforce Platform
---

# LoyaltyPgmPtnrLdgrSummary

Represents the aggregated ledger used by a loyalty program to credit points to or debit points from a prepaid partner's points pack. This ledger can also be used to add or deduct the monetary value of points from the postpaid partner's bill. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmPtnrLdgrSummary in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDate`|Activity Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Partner Ledger Summary Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyPgmPtnrPrepaidPackId`|Loyalty Program Partner Prepaid Pack ID|reference| |18| | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Name|string| |40| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalPoints`|Total Points|double| | |18|4|
|`Type`|Type|picklist| |255| | |

