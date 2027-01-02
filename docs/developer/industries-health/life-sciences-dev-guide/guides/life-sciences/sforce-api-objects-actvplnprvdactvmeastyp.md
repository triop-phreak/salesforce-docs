---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64470a53e180a40293353a85085c8b3797d93d88c27ee18cef494413f37c62c0
title: ActvPlnPrvdActvMeasTyp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-actvplnprvdactvmeastyp.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-actvplnprvdactvmeastyp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d259df51d519165a9835f447083fb116da6e9c64bc1ac33bc4dd6eba2000135a
products:
  - Life Sciences
---

# ActvPlnPrvdActvMeasTyp

Represents a measure type that's included for an activity plan. Defines which measure types appear for a specific activity plan, rather than the org-wide list of available measure types. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The activity plan that includes the measure type.

  This field is a relationship field.

- **Relationship Name**: ActivityPlan
- **Relationship Type**: Master-detail
- **Refers To**: ActivityPlan (the master object)

### ProviderActivityMeasureTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The measure type that's included for the activity plan.

  This field is a relationship field.

- **Relationship Name**: ProviderActivityMeasureType
- **Refers To**: ProviderActivityMeasureType

### SortOrder

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The order of the measure type within the activity plan.
