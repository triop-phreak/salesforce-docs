---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30031307f5848daed05d29136d7ee3cbd36b273959ead1773021de24ad2671d5
title: Promotion Eligible Enrollment Period
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-eligible-enrollment-period-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligible-enrollment-period-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9da3c857521d1d09e97cf582ac2448a62796bd522a1af180878456aa483b432a
products:
  - Marketing
---

# Promotion Eligible Enrollment Period

Output representation of the enrollment eligibility details of a promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`enrollment​EndDate`|String|Date until which customers can enroll for the promotion.|Small, 60.0|60.0|
|`enrollment​StartDate`|String|Date from which customers can enroll for the promotion.|Small, 60.0|60.0|
|`isEnrollment​Required`|Boolean|Indicates whether customers must enroll for the promotion (`true`) or not (`false`).|Small, 60.0|60.0|

