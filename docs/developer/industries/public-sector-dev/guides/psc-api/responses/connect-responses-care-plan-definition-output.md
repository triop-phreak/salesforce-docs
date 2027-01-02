---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b66ac8c5dafe590f2601346f4f8266572884cb3ae0781f54398a5b721192932
title: Care Plan Definition Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan-definition-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-definition-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d39287f95bacb561120f2523ad33d44d911cafcd8be48f216973a31e472d1f6
products:
  - Public Sector
---

# Care Plan Definition Output

Output representation of the care plan definition record and its related goal definition and benefits.

## JSON Example


```nolang
{
  "benefitDefinition": {
    "associatedActionPlanTemplates": {
      "records": [
        {
          "actionPlanTemplateItems": {
            "records": [
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fV4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 3"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM0000004DpS4AU",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 2"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fU4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 1"
              }
            ]
          },
          "id": "0PTRM0000004DIK4A2",
          "name": "Benefit Tasks",
          "status": "Final"
        },
        {
          "actionPlanTemplateItems": {
            "records": [
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fV4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 3"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM0000004DpS4AU",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 2"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fU4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 1"
              }
            ]
          },
          "id": "0PTRM0000004DIK4A2",
          "name": "Benefit Tasks",
          "status": "Final"
        },
        {
          "actionPlanTemplateItems": {
            "records": [
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fV4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 3"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM0000004DpS4AU",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 2"
              },
              {
                "actionPlanTemplateVersion": "0PTRM0000004DIK4A2",
                "id": "0PJRM00000001fU4AQ",
                "isRequired": false,
                "itemEntityType": "Task",
                "name": "benefit task 1"
              }
            ]
          },
          "id": "0PTRM0000004DIK4A2",
          "name": "Benefit Tasks",
          "status": "Final"
        }
      ]
    },
    "id": "0jiRM00000000JwYAI",
    "isActive": true,
    "name": "benefit 1"
  },
  "id": "0jiRM00000000JwYAI"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitDefinition`|[Benefit Output](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-benefit-output.md)|Benefit assignment details of the care plan template benefit.<br/>Note: When goal definition ID is specified in the API request, this property is unspecified.|Small, 56.0|56.0|
|`goalDefinition`|[Goal Definition Output](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-goal-definition-output.md)|Goal assignment details of the care plan template goal.<br/>Note: When benefit ID is specified in the API request, this property is unspecified.|Small, 56.0|56.0|
|`id`|String|ID of the definition record specified in the request.|Small, 56.0|56.0|
|`problemDefinition`|[Problem Definition Output](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-problem-definition-output.md)|Details of the problem definition records.|Small, 57.0|57.0|

