---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2647f871c82a3e171733088486af29ed1ee20c14be312b8caa236f9627ba7cd
title: Visit Planning Create Visits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_visit_planning_create_visits_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_create_visits_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e98853eff2fccfee9bdd4203d5cef3b691e5c7700dc7d860efb14d3c665ff2a1
products:
  - Consumer Goods
---
# Visit Planning Create Visits

Output representation of the visits created for visit planning.

## JSON Example

```
{
  "visitCount": 1,
  "duplicateVisitCount": 0,
  "failedVisitCount": 0,
  "visitIds": [
    "a0Vxx0000000003AAA"
  ],
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`visitCount`|Integer|Indicates the number of visits successfully created.|68.0|
|`duplicateVisitCount`|Integer|Indicates the number of visits skipped as duplicates.|68.0|
|`failedVisitCount`|Integer|Indicates the number of visits that failed to create. See server logs for details.|68.0|
|`visitIds`|String[]|Contains the IDs of the created visits. Empty if responseStatus is ERROR.|68.0|
|`responseStatus`|String|Indicates whether the response status is SUCCESS or ERROR.|68.0|
|`responseMessage`|String|Contains the response message with details if applicable.|68.0|
