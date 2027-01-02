---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a084698c731a40ee5d537e6eb4a0cc685c4d06c5e65d1d3cbac0097ccb538e9e
title: serviceresource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-serviceresource.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-serviceresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 668e6e6b2679b1325e6b6b195a48b019d2785f91ed648e3c843f3c9950dcb000
products:
  - Energy and Utilities
---

# serviceresource

Represents a service technician or service crew in Field Service and Salesforce Scheduler, or an agent in Workforce Engagement. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### PayGradeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The pay grade associated with the service resource. This field is a relationship field.
-   **Relationship Name**: PayGrade
-   **Refers To**: PayGrade
