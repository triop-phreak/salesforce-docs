---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bdff9f04232e377dbc9ef2df60d64e52c9a35830e603216cc83d62fe69a6e1e
title: ActionPlanVisit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-actionplanvisit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-actionplanvisit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3ccb7ca8fb30c42be9f7f73bc62bf501f11d67a03235d684dc72ed55c2f2af
products:
  - Life Sciences
---

# ActionPlanVisit

Represents a connection between a field visit and a predefined action plan of standardized tasks (for example, retail audits, merchandising checks, service steps), ensuring on-site work is executed and tracked consistently. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Identifies the master action plan associated with this visit's action plan.

  This field is a relationship field.

- **Relationship Name**: ActionPlan
- **Relationship Type**: Master-detail
- **Refers To**: ActionPlan (the master object)

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures free-form notes on observations, discussions, or actions related to the action plan's tasks during the visit.

### VisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the action plan addressed or considered during the visit.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit
