---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06f199ddf6af72d295b7dc6739d8d033d7e9608c0da5a09c8430e2bf8de49710
title: Work Type Lead Time Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-work-type-lead-time-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-work-type-lead-time-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60c084538d3430ce04c27cfaaaba477917834880201a9b79760ce38373ca9954
products:
  - Life Sciences
---

# Work Type Lead Time Output

Output representation of a list of work types and their associated lead times.

## JSON example


```nolang
{
   "code":"202",
   "isSuccess":true,
   "message":"",
   "workTypeLeadTimeMap":{
      "08qxx0000004QlUAAU":1,
      "08qxx0000004QjsAAE":1,
      "08qxx0000004Qn6AAE":5
   }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|API response code.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 60.0|60.0|
|`message`|String|Error message when the request fails.|Small, 60.0|60.0|
|`workTypeLeadTimeMap`|Map\<String, Integer>|Key value pairs of work type IDs and their corresponding lead times in days.|Big, 60.0|60.0|

