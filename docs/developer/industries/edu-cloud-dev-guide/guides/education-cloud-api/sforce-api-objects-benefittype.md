---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d66b969559d6f65fd2d123df29e6cf292cc506e4a17847563ed87391027646f
title: BenefitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-benefittype.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-benefittype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ffed79dc1598afb70410dca5ba8973bd6ba084f55a34764da207dba4fafda88
products:
  - Education
---

# BenefitType

Represents information about the type of benefits that can be applied to an individual or a group. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Required. The category of the benefit type. Picklist values aren't provided for this field and must be added based on the requirements of the organization.
-   **Possible values**:

    -   `Advising`
    -   `Goods`
    -   `Mentoring`
    -   `Monetory`
    -   `Session`

For more information, see [BenefitType in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_benefittype.htm).

