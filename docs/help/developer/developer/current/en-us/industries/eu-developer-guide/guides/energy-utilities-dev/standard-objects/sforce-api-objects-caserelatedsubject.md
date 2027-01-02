---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe1096d4d0b591b878c6d7aa85c0dd42cd939e8d36367cd5fa2665a84bf6fe53
title: CaseRelatedSubject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-caserelatedsubject.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-caserelatedsubject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43fe8ff30cfbcbead847ce72a0eea0388abb6009006b005ff4608c1d99cf5a71
products:
  - Energy and Utilities
---

# CaseRelatedSubject

Represents a junction between a case and an object impacted by the case.  This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The case number associated with the reference object. This field is a relationship field.
-   **Relationship Name**: Case
-   **Refers To**: Case

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object that's associated with the case. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceObject
-   **Refers To**: BillingAccount, Location, ServicePoint
