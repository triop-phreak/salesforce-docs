---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94030a7ad9b040bb9ea35ed03f36ab44f9d444f2d5331215850a97b4d307e6d3
title: RRA Insight Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-insight-target.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-insight-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a47bfc919e7e91f2b5384862c84695c33ce6241c154f6b176a388d729c1c2b8c
products:
  - Industry Solutions
---

# RRA Insight Target

Output representation details of the target record metadata for the insight.

## JSON Example



```nolang
{
    "targetRecordId": "006xx0000001234AAA",
    "targetRecordObject": "Opportunity"
  }
```

## Properties

| Property Name        | Type   | Description                                                                      | Filter Group and Version | Available Version |
| -------------------- | ------ | -------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `targetRecordId`     | String | Unique identifier of the target record associated with the relationship insight. | Big, 67.0                | 67.0              |
| `targetRecordObject` | String | API name of the target object type.                                              | Big, 67.0                | 67.0              |
