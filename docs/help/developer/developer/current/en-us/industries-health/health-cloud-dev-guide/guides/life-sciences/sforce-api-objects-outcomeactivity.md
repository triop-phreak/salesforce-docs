---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87d10c3df44d04a2c854084c9bd22d3d563338f7d074d9f64ca2c79ca3ac2405
title: OutcomeActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-outcomeactivity.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-outcomeactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff6620575388a1c08a02cdef74c60c444e50d20b890e3990ebacc8dbdc1e8944
products:
  - Life Sciences
---

# OutcomeActivity

Represents a junction between Outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products where the Health Cloud Foundation (for Health Cloud) or Health Cloud Starter (for Life Sciences Cloud), and Patient Program Outcome Management permission sets are assigned to users.

## Fields

### CareProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care program associated with the outcome activity.

  This field is a relationship field.

  This field is available in API version 61.0 and later with the Patient Program Outcome Management permission set.

- **Relationship Name**: CareProgram
- **Relationship Type**: Lookup
- **Refers To**: CareProgram

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this outcome activity.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this outcome activity.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the outcome activity.

### OutcomeActivityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The type of activity that's associated with the outcome, such as care program.
- **Possible values**:

  - `Care Program` —This value is available from API version 61.0 and later.

### OutcomeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The outcome that's associated with the outcome activity.

  This field is a relationship field.

- **Relationship Name**: Outcome
- **Relationship Type**: Master-Detail
- **Refers To**: Outcome

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OutcomeActivityFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [OutcomeActivityHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
