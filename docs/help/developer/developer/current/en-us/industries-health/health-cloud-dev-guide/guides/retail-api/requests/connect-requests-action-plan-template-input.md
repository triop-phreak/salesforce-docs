---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a2c68325da3cd3bfa8af88a33569f08665e9c6bcdf04136ad4abef7e030574f
title: Action Plan Template Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/retail-api/requests/connect-requests-action-plan-template-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-action-plan-template-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a01eff2c01b6ed66a17fc12b2749fed3230121d6e0dca5ef92a302be3b3cfc61
products:
  - Life Sciences
---

# Action Plan Template Input

Input representation of an action plan template.

## JSON Example


```nolang

"actionPlanTemplate": {
  "templateId": "0PTxx0000004C92GAE",
  "templateItemFilters": [
    {
      "templateItemId": "0PJxx0000004C92GAE"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`templateId`|String|ID of an action plan template.|Optional|55.0|
|`templateItemFilters`|[Action Plan Template Item Filters Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-action-plan-template-item-filters.md)[]|Details of the action plan template item filters.|Optional|55.0|

