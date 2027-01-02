---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09f31599e6e1cdef8fb1e2b164843621120a8f1331c64ec8e1f92b2adac3047c
title: Eligible Enrollment Period Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-eligible-enrollment-period-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-eligible-enrollment-period-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5e7f11a71a8dc0de347fa12d204992eff0fa2ac34e36447c4f4282600248e3b
products:
  - Marketing
---

# Eligible Enrollment Period Input

Input representation of the enrollment eligibility details for the promotion.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`enrollment​EndDate`|String|Date until which customers can enroll for the promotion.|Optional|60.0|
|`enrollment​StartDate`|String|Date from which customers can enroll for the promotion.|Optional|60.0|
|`isEnrollment​Required`|Boolean|Indicates whether customers must enroll for the promotion ( `true` ) or not ( `false` ). The default value is `false`.|Optional|60.0|

