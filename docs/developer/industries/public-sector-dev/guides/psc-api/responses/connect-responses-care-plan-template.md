---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 218ac22431a43557706fed79a8e6b581690186eb738326889cb568f15fec51ab
title: Care Plan Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan-template.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10c68ea3453ecf84e083a02d30199a4f61ab908335f1e851a939f2bf8af61f2b
products:
  - Public Sector
---

# Care Plan Template

Input representation of the care plan template benefit and care plan template goal records associated with the care plan template.

## JSON Example


```nolang
{
  "carePlanTemplateBenefits": {
    "records": [
      {
        "associatedBenefit": {
          "id": "0jiRN000000000pYAA",
          "isActive": true,
          "name": "Rehab benefit"
        },
        "id": "1tbRN000000000VYAQ",
        "priority": "Low"
      },
      {
        "associatedBenefit": {
          "id": "0jiRN000000000fYAA",
          "isActive": true,
          "maximumAmount": 5000,
          "name": "Meditation benefit"
        },
        "id": "1tbRN0000000019YAA",
        "priority": "Low"
      }
    ]
  },
  "carePlanTemplateGoals": {
    "records": [
      {
        "associatedGoalDefinition": {
          "id": "1gdRN0000000006YAA",
          "name": "Career goal",
          "status": "Active",
          "type": "Individual"
        },
        "id": "1tgRN000000001JYAQ",
        "priority": "Low"
      },
      {
        "associatedGoalDefinition": {
          "id": "1gdRN000000000GYAQ",
          "name": "Goal with benefit",
          "status": "Active",
          "type": "Strategic"
        },
        "id": "1tgRN0000000027YAA",
        "priority": "Low"
      }
    ]
  },
  "id": "1stRN0000000006YAA",
  "name": "CPT 2",
  "status": "Published"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`associatedAction​PlanTemplates`|[Action Plan Template List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-action-plan-template-list.md)|List of the associated action plan template records.|Small, 56.0|56.0|
|`carePlanTemplate​Benefits`|[Care Plan Template Benefit List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-template-benefit-list.md)|List the benefit details of a care plan template.|Small, 55.0|55.0|
|`carePlanTemplate​Goals`|[Care Plan Template Goal List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-template-goal-list.md)|List the goal details of a care plan template.|Small, 55.0|55.0|
|`id`|String|ID of the care plan template record.|Small, 55.0|55.0|
|`name`|String|Name of the care plan template record.|Small, 55.0|55.0|
|`status`|String|Status of the care plan template record.|Small, 55.0|55.0|

