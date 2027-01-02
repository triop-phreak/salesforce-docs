---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ec30b2e8f38aadca134f12bf338de9f1df68fe037cc7d24485d79804d39914c
title: Offer Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/business-apis/responses/connect-responses-offer-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-offer-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff223273211ee2919ca14512f1015702f791f4ba35e28228a3a2a65e625442e
products:
  - Marketing
---

# Offer Details

Detailed information about an eligible offer

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`campaignId`|String|Unique identifier of the campaign associated with the offer.|Big, 66.0|66.0|
|`couponCode`|String|Coupon code associated with the offer.|Big, 66.0|66.0|
|`description`|String|Description of the offer.|Big, 66.0|66.0|
|`endDate`|String|Date and time until when the offer is available to customers.|Big, 66.0|66.0|
|`name`|String|Name of the offer.|Big, 66.0|66.0|
|`offerCode`|String|Unique offer code.|Big, 66.0|66.0|
|`offerId`|String|Unique identifier of the offer|Big, 66.0|66.0|
|`offerTreatments`|[Offer Treatment](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-offer-treatment.md)[]|List of offer treatments applicable for the requested channels.|Big, 66.0|66.0|
|`priority`|Integer|Priority number of the offer compared to the other offers of the related promotion.|Big, 66.0|66.0|
|`promotionId`|String|Unique identifier of the promotion associated with the offer.|Big, 66.0|66.0|
|`startDate`|String|Date and time from when the offer is available to customers.|Big, 66.0|66.0|

