---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 202e0ec4966cf1f891f2d8359d7a38e7f74977be02e571176a48408128e7fbe4
title: Store Check Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_store_check_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_store_check_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d421e32da167bae318158392a24cf79e683c16e14f24ce9c73a249f8537055f
products:
  - Consumer Goods
---
# Store Check Output

Output representation of the store check for a visit, including its assessment task definitions, indicators, and preset values.

## JSON Example

```
{
  "visitId": "a0Vxx0000000001AAA",
  "visitDate": "2026-08-17",
  "visitSpecName": "Standard Store Check",
  "plannedVisitStartTime": "2026-08-17T09:00:00Z",
  "plannedVisitEndTime": "2026-08-17T10:00:00Z",
  "visitStatus": "Planned",
  "accountId": "001xx000003GadmAAC",
  "visitSpecId": "a0Wxx0000000001AAA",
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "taskDefinitions": [
    {
      "id": "a0Exx0000000001AAA",
      "indicators": [
        {
          "id": "a0Hxx0000000001AAA",
          "label": "Shelf Clean"
        }
      ]
    }
  ],
  "metadata": {
    "totalTaskDefinitions": 1,
    "totalIndicatorDefinitions": 1,
    "answeredIndicatorDefinitions": 0,
    "mandatoryIndicatorDefinitions": 1
  },
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`visitId`|String|Stores the visit record ID.|68.0|
|`visitDate`|String|Indicates the planned visit start time as date only (yyyy-MM-dd). Fallback: ActualVisitStartTime, then today's date. Used for assessment task definition ValidFrom or ValidTo filtering.|68.0|
|`visitSpecName`|String|Stores the human-readable name of the visit specification.|68.0|
|`plannedVisitStartTime`|DateTime|Indicates the planned visit start time as ISO datetime.|68.0|
|`plannedVisitEndTime`|DateTime|Indicates the planned visit end time as ISO datetime.|68.0|
|`visitStatus`|String|Indicates the visit status. One of: Planned, InProgress, Completed, Abandoned, Unscheduled, None, Error.|68.0|
|`accountId`|String|Identifies the retail store account.|68.0|
|`visitSpecId`|String|Identifies the visit specification used for assessment task definition eligibility scoping.|68.0|
|`internalOrganizationUnitId`|String|Identifies the internal organization unit that scopes this visit specification.|68.0|
|`taskDefinitions`|[Task Definition Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_task_definition_output.md)[]|Contains all eligible assessment task definitions for this visit scoped to store check context (AssessmentContext IN Store or InStore). Each assessment task definition contains its indicators with existing or preset values.|68.0|
|`metadata`|[Store Check Metadata Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_store_check_metadata_output.md)|Provides summary counts.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
