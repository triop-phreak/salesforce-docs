---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61d6acb37726b2f8c8d9df3dec892e0809ce8f7958f68e2c01ec0e0a16d63ffc
title: Referral Assignment Rule Condition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-condition-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-condition-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec56466474af0729719e8c9115e911a6b52267ea9cdf5af5eadbbedf70b3c84b
products:
  - Financial Services
---

# Referral Assignment Rule Condition

A condition returned as part of a referral assignment rule.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldApiName`|String|API name of the field. It’s the context definition tag name on the referral record, for example, `Referral_Product__c`.|Big, 67.0|67.0|
|`operator`|String|Operator that’s used to evaluate the field value. Valid values are: Equals, NotEquals, LessThan, LessThanOrEquals, GreaterThan, GreaterThanOrEquals, Between, IsNotNull, IsNull, Contains, DoesNotContain, In, NotIn, StartsWith, EndsWith.|Big, 67.0|67.0|
|`values`|String[]|Comparison values for the selected operator. Use two values for Between; one or more for In or NotIn.|Big, 67.0|67.0|
|`sortOrder`|Integer|Order in which this rule is executed.|Big, 67.0|67.0|

