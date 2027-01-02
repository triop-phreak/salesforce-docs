---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79493210eeabe84043d226afe90ae1d76633e0f582de57c0684bb7dcfabff73b
title: Stage Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/stage-management/responses/connect-responses-object-stage-value-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-object-stage-value-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12e0ddc165424013aa6811d4e3e5586afa0abe096e2712100b5a36ab276f1ea2
products:
  - Industry Solutions
---

# Stage Details

Output representation of the details associated with a stage.

## JSON Example



```nolang
{
  "stages": [
    {
      "executedStepsCount": 0,
      "fulfillmentSteps": [],
      "isActive": true,
      "plannedStepsCount": 0,
      "stageName": "Initiated"
    },
    {
      "executedStepsCount": 0,
      "fulfillmentSteps": [
        {
          "actions": {},
          "details": {
            "dynamicFields": {
              "Fulfillment Step Definition Name": "T_I_RS_1"
            },
            "taskSubType": "Manual Task"
          },
          "id": "0qDxx00000000BJEAY",
          "name": "T_I_RS_1",
          "status": "Started",
          "stepType": "ManualTask"
        },
        {
          "actions": {},
          "details": {
            "dynamicFields": {
              "Fulfillment Step Definition Name": "T_I_IR_2"
            },
            "taskSubType": "Screen Flow"
          },
          "id": "0qDxx00000000BKEAY",
          "name": "T_I_IR_2",
          "status": "Not Started",
          "stepType": "ManualTask"
        },
        {
          "actions": {},
          "details": {
            "dynamicFields": {
              "Fulfillment Step Definition Name": "S_RS_I_1"
            },
            "taskSubType": "Manual Task"
          },
          "id": "0qDxx00000000CvEAI",
          "name": "S_RS_I_1",
          "status": "Completed",
          "stepType": "ManualTask"
        }
      ],
      "isActive": false,
      "plannedStepsCount": 3,
      "stageName": "Risk Screening"
    }
  ]
}
```

## Properties

| Property Name         | Type                                                                     | Description                                                                                                            | Filter Group and Version | Available Version |
| --------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `executedSteps​Count` | Integer                                                                  | Number of steps executed to fulfill the stage requirement. It represents the number of `fulfillmentSteps`.             | Small, 61.0              | 61.0              |
| `fulfillment​Steps`   | [Fulfillment Step Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-fulfillment-step-info.md)[] | Details of fulfillment step and fulfillment step definition associated with the stage.                                 | Small, 61.0              | 61.0              |
| `isActive`            | Boolean                                                                  | Indicates whether the stage is active (`true`) or not (`false`). The current stage is always active.                   | Small, 61.0              | 61.0              |
| `plannedSteps​Count`  | Integer                                                                  | Number of planned steps to fulfill the stage requirement, which represents the number of fulfillment step definitions. | Small, 61.0              | 61.0              |
| `stageName`           | String                                                                   | Name of the stage.                                                                                                     | Small, 61.0              | 61.0              |
