---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14516d7a6b1d777a7011233215263ef50f2128f3f3780a903588b8f67c83e5d1
title: AssessmentEnvelopeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-assessmentenvelopeitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-assessmentenvelopeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c501da454f39b2f309218f4d0f0d1da846553d742dbaa83a58c7e81fd5df2d5
products:
  - Education
---

# AssessmentEnvelopeItem

Represents information about an item in an envelope that contains the assessments related to a learner. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date after which the assessment envelope becomes inactive.

### PulseCheckOccurrenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The occurrence of the pulse check associated with the Assessment Envelope Item.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from which the assessment envelope becomes active.

For more information, see [AssessmentEnvelopeItem in Health Cloud](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_assessmentenvelopeitem.htm).

