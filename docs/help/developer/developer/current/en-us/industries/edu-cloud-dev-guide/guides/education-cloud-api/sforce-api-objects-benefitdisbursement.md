---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8f686b150da50fc595c9f6f33cacb726035050056e4c9ad5fbd0a2f2cb7ccd4
title: BenefitDisbursement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-benefitdisbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-benefitdisbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8b7b5c2cbcf4ae4ee8e1f4a528be46620009aa09f3e877dba72610fc01a5c63
products:
  - Education
---

# BenefitDisbursement

Represents the allocation of an enrollee's benefit that can be made as monetary or non-monetary with different frequencies. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ServiceAppointmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Service Appointment associated with the Benefit Disbursement.

    This field is a relationship field.

-   **Relationship Name**: ServiceAppointment
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceAppointment

For more information, see [BenefitDisbursement in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_pm_objects_benefitdisbursement_standard_fields.htm).

