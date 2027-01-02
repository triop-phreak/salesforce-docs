---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c13dc9ebcc1963215924aaf2c76cecb412b940acdeeefbd7a62fc4e27fc90439
title: ApplicationTimeline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-applicationtimeline.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-applicationtimeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f96a86ce64b0701d6d9abb33fe1450b554e719e7d5413635a049b84ef8657126
products:
  - Education
---

# ApplicationTimeline

Represents the milestone dates in the application process. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### OfferRoundStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the admissions offer round that's associated with the application timeline.
-   **Possible values**:

    -   `Draft`
    -   `Open`
    -   `Processing`
    -   `Released`
    -   `Closed`
    -   `Finalized`

