---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1769f655851cdbed259b6f8d0ef8d420335ba41eff39916f056e1d747bb506b
title: Fulfillment Step Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/stage-management/responses/connect-responses-fulfillment-step-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-fulfillment-step-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5efcaa25813cf9a1257b4bba6a7a7de1536f2edcce7f1432f02292f6e8631799
products:
  - Industry Solutions
---

# Fulfillment Step Details

Output representation of the fulfillment steps associated with a stage.

## JSON Example



```nolang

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
      ]
```

## Properties

| Property Name | Type                 | Description                                                                             | Filter Group and Version | Available Version |
| ------------- | -------------------- | --------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actions`     | Map\<String, Object> | Details of actions being performed for a fulfillment step based on the step type.       | Small, 61.0              | 61.0              |
| `details`     | Map\<String, Object> | Details of a fulfillment step required for the stage overview.                          | Small, 61.0              | 61.0              |
| `id`          | String               | ID of the fulfillment step.                                                             | Small, 61.0              | 61.0              |
| `name`        | String               | Name of the fulfillment step.                                                           | Small, 61.0              | 61.0              |
| `status`      | String               | Status of the current fulfillment step.                                                 | Small, 61.0              | 61.0              |
| `stepType`    | String               | Step type of the current fulfillment step, such as manual task, auto task, and callout. | Small, 61.0              | 61.0              |
