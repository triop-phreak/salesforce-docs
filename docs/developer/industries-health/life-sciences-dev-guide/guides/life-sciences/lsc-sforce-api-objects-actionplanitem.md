---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7bd4e96a6372dde9201bd3574c2bfdea75cd8dd9da8d52520d38bcd1f2cc0d7
title: ActionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplanitem.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb95b20842b89b80eddffd44dc666d829348e2364f576d2e4f5a1f754e3ccce0
products:
  - Life Sciences
---

# ActionPlanItem

Standard and custom fields extend the standard ActionPlanItem object to represent the junction between Action Plan and Provider Engagement Compliance Cycle.

The ActionPlanItem object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlanItem object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The ID of the action plan template item this item was created from.

  This field is a relationship field.

- **Relationship Name**: ActionPlanTemplateItem
- **Refers To**: ActionPlanTemplateItem

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

**See Also**

- [_Key Account Management_: ActionPlanItem](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplanitem-kam.md)
