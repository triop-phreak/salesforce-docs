---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d374b81325dd4e6a6bd69edd48e729c293e77b9cc1e1d95b3fc36333577190b
title: Enrollment Details for Eligible Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-enrollment-detail.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-enrollment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84dce0b31fc69331b08f3880ecc4258a78a64c8c70b01876e73a807a972053d7
products:
  - Marketing
---

# Enrollment Details for Eligible Promotions

The details of a customer’s enrollment in a promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`enrollmentEffectiveDateTime`|String|Date and time when the customer enrolled in the promotion.|Big, 67.0|67.0|
|`enrollmentExpirationDateTime`|String|Date and time until when the customer stays enrolled in the promotion.|Big, 67.0|67.0|
|`isCustomerEnrolled`|Boolean|Indicates whether the customer is enrolled in the promotion (`true`) or not (`false`). The default value is `false.`|Big, 67.0|67.0|
|`isPromotionEnrollmentEnabled`|Boolean|Indicates whether promotion is enabled for customer enrollment (`true`) or not (`false`). The default value is false.|Big, 67.0|67.0|

