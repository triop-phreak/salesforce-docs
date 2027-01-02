---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fc29cbcb4ef03f7b983c846b3761f039357f40858e3e0c904c14f3345ccd7f4
title: Referral Assignment Rule Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-delete-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-delete-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 882998ea57a7b3c5187c68f7884510258641fa54936d2842840a827f94c0f807
products:
  - Financial Services
---

# Referral Assignment Rule Delete

The response representation returned after deleting a referral assignment rule.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "deletedRuleApiName": "Assign_big_home_loans_to_UserB_1779624043348"
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 67.0|67.0|
|`httpStatusCode`|Integer|HTTP status code that indicates the result of the API operation.|Big, 67.0|67.0|
|`deletedRuleApiName`|String|API name of the rule that’s deleted.|Big, 67.0|67.0|

