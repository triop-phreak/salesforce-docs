---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a35888207736ee6141f1873570fa89a64997d4f3bdeadde48e9361948d1ab570
title: BenefitAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-benefitassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-benefitassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 550e9978125e1184935bfa10b83e21809853077a4d999b2bbad58d5763f35aa5
products:
  - Education
---

# BenefitAssignment

Represents the enrollment information of an individual to a benefit. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact who provides the benefit that's associated with the benefit assignment.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

For more information, see [BenefitAssignment in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.246.0.nonprofit_cloud.meta/nonprofit_cloud/npc_pm_objects_benefitassignment_standard_fields.htm).

