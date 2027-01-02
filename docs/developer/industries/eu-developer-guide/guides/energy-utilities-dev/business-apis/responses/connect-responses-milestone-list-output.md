---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fd0c93ed21f16defafc0bd776c11bc55fa3e38c75a8ae4688ca56975e7e7d95
title: Milestones Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-milestone-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-milestone-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc14359348b7660ae12a01cf024fef97682ff996786489c7b676fb321dada56
products:
  - Energy and Utilities
---

# Milestones Response

Review milestone records returned for the specified service record and determine whether the tracker is read-only.

## JSON Example


```nolang
{
  "milestones": [
    {
      "id": "0mIxx0000008AbcCAE",
      "name": "Application Review",
      "status": "In Progress"
    }
  ],
  "readOnly": false
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`milestones`|[Milestone Details Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-milestone-details.md)[]|List of milestone records for the specified service record.|Optional|68.0|
|`readOnly`|Boolean|Indicates whether the milestone tracker should be rendered read-only for the current user context.|Optional|68.0|

