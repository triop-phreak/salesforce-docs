---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7342fda3a3e90babaf35ba71121a4e0aec3d1a6a0c5e34286d75948862d073b3
title: Before You Begin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-before-you-begi.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-before-you-begi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4088e2dd4ba8211327679f6c711cf6d89ba05292ad96d85c6f4951171c097d7
products:
  - Industry Solutions
---
# Before You Begin

To use Standard Digital Commerce, enable the required configuration settings.

- Enable JSONAttribute V2 Schema. For more information, see [JSONAttribute v2 Schema Upgrade Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&type=5).

- Enable CPQ Configuration settings:

  - UseAssetReferenceIdForParentAndRoot

  - CacheAPI.CreateCartFromContextKey

- Upgrade to Winter '23.

- Test the existing Digital Commerce APIs on your org. For more information, see [Digital Commerce (Cacheable) APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commercecacheableapis.md).

- Verify that the required picklist values for CachedAPIResponse**c.Type**c object are available in your org.

  - compiledPricingData
  - compiledOfferHierarchy
  - compiledAdvancedRule
  - compiledTemporaryData
  - cartDocument
  - compiledContextRule
  - compiledCalculationMatrix
  - compiledPromotionData
  - compiledJobInfo
