---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 305f7ea1457ffd20b3a643c4324107b88b1c45b6865a1d6796f355aaf2045f97
title: Care Plan Template Associations Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-care-plan-template-associations-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-template-associations-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fbfcc3d5c4d825f25d734dac344d1c6778f29dba6fcb8d2c83b729fa036e8f
products:
  - Public Sector
---

# Care Plan Template Associations Input

Input representation of the association of the care plan template benefit and care plan template goal records with the care plan template.

## Root XML Tag

`<CarePlanTemplateAssociationsInput>`

## JSON Example


```nolang
{
  "carePlanTemplateGoals": {
    "records": [
      {
        "goalDefinitionId": "1gdRN0000000006YAA",
        "priority": "High"
      },
      {
        "goalDefinitionId": "1gdRN0000000001YAA",
        "priority": "Medium"
      },
      {
        "goalDefinitionId": "1gdRN000000000GYAQ",
        "priority": "Low"
      }
    ]
  },
  "carePlanTemplateBenefits": {
    "records": [
      {
        "benefitId": "0jiRN000000000kYAA",
        "priority": "High"
      },
      {
        "benefitId": "0jiRN000000000fYAA",
        "priority": "Low"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`carePlanTemplate​Benefits`|[Care Plan Template Benefit Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-template-benefit-input.md)[]|Represents a junction between a care plan template and a benefit. This object stores the benefit details of a care plan template.|Optional|55.0|
|`carePlanTemplate​Goals`|[Care Plan Template Goal Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-template-goal-input.md)[]|Represents a junction between a care plan template and a goal definition. This object stores the goal details of a care plan template.|Optional|55.0|

