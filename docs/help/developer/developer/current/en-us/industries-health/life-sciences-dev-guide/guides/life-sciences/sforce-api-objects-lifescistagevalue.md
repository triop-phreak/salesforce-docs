---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2dcaae64ac0493ae6d451410c6f7257c3f56e6e0c0f15275e50efe6676f4af2
title: LifeSciStageValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistagevalue.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistagevalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce1d99ee93a85bca4b9236baaa5d27c36759553d260e4907dae61c2533cf31de
products:
  - Life Sciences
---

# LifeSciStageValue

Represents an individual step within a workflow. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FieldValue

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. A specific step in a workflow. This value corresponds to a field value in the related stage path's Field API Name field.

### LifeSciStagePathId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The stage path associated with the stage value.

  This field is a relationship field.

- **Relationship Name**: LifeSciStagePath
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStagePath (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage value record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.
