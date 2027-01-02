---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14a0bae9aa4de759eec57af560768fb4092fdbf6f1147bcfe65cbb03bb196f23
title: ProgramApplnFormTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-programapplnformtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-programapplnformtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7342305cafbaa43587f567bd72eda60f0a6bf7437ba9e0b6836bb04eb2d1eb80
products:
  - Energy and Utilities
---

# ProgramApplnFormTemplate

Represents an application form template used to enroll in a program.  This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationFormTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The application form template associated with the record. This field is a relationship field.
-   **Relationship Name**: ApplicationFormTemplate
-   **Refers To**: ApplicationFormTemplate

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The program associated with the record. This field is a relationship field.
-   **Relationship Name**: Program
-   **Refers To**: Program
