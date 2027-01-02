---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de9f24861899949d34667451227bab9f99561833c61c38f60cc47c4cddf0f3e6
title: WebStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67a4d36efb535409a35918757ad7d45c2ea3f927c18a8279ad4e723def01c51a
products:
  - Salesforce Platform
---

# WebStore

Represents a B2B or D2C store. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebStore](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CheckoutTimeToLive`|Checkout Time To Live|int|9| | | |
|`CheckoutValidAfterDate`|Checkout Valid After Date|datetime| | | | |
|`Country`|Default Ship To Country|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefaultLanguage`|Default Language|picklist| |255| | |
|`DefaultTaxLocaleType`|Tax Type|picklist| |255| | |
|`DefaultTaxPolicyId`|Tax Policy ID|reference| |18| | |
|`Description`|Description|textarea| |1000| | |
|`ExternalReference`|External Reference ID|textarea| |32000| | |
|`GuestBuyerProfileId`|Guest Buyer Profile ID|reference| |18| | |
|`GuestCartTimeToLive`|Guest Cart Time To Live|int|9| | | |
|`Id`|Store ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`MaxValuesPerFacet`|Maximum Values per Filter|int|9| | | |
|`Name`|Store Name|string| |255| | |
|`OptionsAutoFacetingEnabled`|Autoselect the 10 Most Relevant Facets|boolean| | | | |
|`OptionsCartAsyncProcessingEnabled`|Cart Async Processing Enabled|boolean| | | | |
|`OptionsCartCalculateEnabled`|Cart Calculate Enabled|boolean| | | | |
|`OptionsCartToOrderAutoCustomFieldMapping`|Automatically map custom fields from cart to order|boolean| | | | |
|`OptionsCommerceEinsteinActivitiesTracked`|Commerce Einstein Activities Tracked|boolean| | | | |
|`OptionsCommerceEinsteinDeployed`|Commerce Einstein Deployed|boolean| | | | |
|`OptionsDuplicateCartItemsEnabled`|Duplicate Cart Items Enabled|boolean| | | | |
|`OptionsGuestBrowsingEnabled`|Guest Browsing Enabled|boolean| | | | |
|`OptionsGuestCartEnabled`|Guest Cart Enabled|boolean| | | | |
|`OptionsGuestCheckoutEnabled`|Guest Checkout Enabled|boolean| | | | |
|`OptionsPreserveGuestCartEnabled`|Preserve Guest Cart Enabled|boolean| | | | |
|`OptionsSkipAdditionalEntitlementCheckForSearch`|Skip Entitlement Checks During Search|boolean| | | | |
|`OptionsSkuDetectionEnabled`|Sku Detection Enabled|boolean| | | | |
|`OptionsSplitShipmentEnabled`|Split Shipment Enabled|boolean| | | | |
|`OrderActivationStatus`|Order Activation Status|picklist| |40| | |
|`OrderLifeCycleType`|Order Life Cycle Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaginationSize`|Results per Page|int|9| | | |
|`PricingStrategy`|Pricing Strategy|picklist| |255| | |
|`ProductGrouping`|Product Variation|picklist| |255| | |
|`SortByPricebookId`|Price Book for Sorting ID|reference| |18| | |
|`StrikethroughPricebookId`|Price Book ID|reference| |18| | |
|`SupportedCurrencies`|Supported Currencies|textarea| |32000| | |
|`SupportedLanguages`|Supported Languages|textarea| |2000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## WebStoreShare

Represents a sharing entry on a B2B or D2C store. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebStoreShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstoreshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

