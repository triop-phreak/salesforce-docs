---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a042d79a046543a8754443cb7944f682fef55f2fa390235ef20a7961ee8231c2
title: Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-benefit.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c879604e44289decb84b5d2e45f755dfde7aa716641dd5c5ae127c47eecb1e9c
products:
  - Education
---

# Benefit

Represents information about benefits associated with a program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanRegisterAsProvider

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a user can self-register as a provider of the benefit (true) or not (false) on an Experience Cloud site.
-   **Default value**: `false`

### OmniProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Omni Process associated with the Benefit.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Relationship Type**: Lookup
-   **Refers To**: OmniProcess

For more information, see [Benefit in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.246.0.nonprofit_cloud.meta/nonprofit_cloud/npc_pm_objects_benefit_standard_fields.htm).

