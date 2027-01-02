---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7029fe41bc72284abf9b7f22c6a2b5c835bffc80b64f378f49c540f8bb8e0bf7
title: PersonCompetency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personcompetency.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personcompetency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff06d612e60a7106b9d51cae545a1772874930b4a473877a82cf90b15c6d85f8
products:
  - Education
---

# PersonCompetency

Represents the skills and competencies of a person. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Stage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the stage of the person's competency.
-   **Possible values**:

    -   `Acquired`
    -   `Interested`

