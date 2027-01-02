---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2fe09792670eb4c96afdf51cfc73597fc46303f3e496821f35b38bb2139bcf3
title: ServiceTerritoryMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-serviceterritorymember.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-serviceterritorymember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e595e43c621203ccdec1fb2066cc97b591767772e9d60eccf27163c4d4f6cdb7
products:
  - Education
---

# ServiceTerritoryMember

Represents a service resource who can be assigned in a service territory in Field Service, Salesforce Scheduler, Workforce Engagement, or Education Cloud. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location where the service resource takes appointments.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Relationship Type**: Lookup
-   **Refers To**: Location

For more information, see [ServiceTerritoryMember in Salesforce Scheduler](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/sforce_api_objects_serviceterritorymember.htm).

