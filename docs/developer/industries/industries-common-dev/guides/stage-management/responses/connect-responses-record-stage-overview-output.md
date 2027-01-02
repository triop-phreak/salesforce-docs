---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00f4b453cb7f58ac965645b57820e04b8ced47acd6fb4013d7eb22920406f7f6
title: Stage Management Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/stage-management/responses/connect-responses-record-stage-overview-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-stage-overview-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c687d39b161114948eddb33009600c14bc3ae34d7b0cb799da1da1c89f367ac6
products:
  - Industry Solutions
---

# Stage Management Details

Output representation of the details of stage management.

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

| Property Name | Type                                                            | Description                       | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------- | --------------------------------- | ------------------------ | ----------------- |
| `stages`      | [Stage Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-object-stage-value-info.md)[] | List of stages and their details. | Small, 61.0              | 61.0              |
