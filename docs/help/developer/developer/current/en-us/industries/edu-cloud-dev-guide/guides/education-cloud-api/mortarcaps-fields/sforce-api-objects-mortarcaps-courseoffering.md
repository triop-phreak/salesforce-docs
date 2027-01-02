---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aadab631bf381aed2e4c48b41d0f3aa9eb56f26e0d7e5c44aadd40978acc4c2
title: CourseOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-courseoffering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-courseoffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 535ecb8f585df7036fbcee391bf9701490dd7fa3a419dd088963de53daa8907a
products:
  - Education
---

# CourseOffering

Represents an instance of a training course with location and date details of training courses This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### IsPrimaryOffering

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the course offering is the primary offering for the learning course (true) or not (false). Multiple course offerings can exist for the same learning course, but only one is primary.

### HasOverallResult

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: When a learning course has multiple course offerings, indicates whether this course offering carries the overall course result (true) or not (false).

### IsOpenToExchangeStudents

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the course offering is open to exchange students from a partner institution (true) or not (false).

