---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7a7096c7c8c94cb4e4c42e378afe5eb0bfbfd0832fcad43c85506d636eb423
title: TimeSheetTemplateAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-timesheettemplateassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-timesheettemplateassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b672009fcb00d3b27b6df3926a88e35f8b65a9e4b28d6344588751f93576f35e
products:
  - Salesforce Platform
---

# TimeSheetTemplateAssignment

Represents the assignment of a time sheet template to a profile.

## Version

Introduced in API version 46.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Special Access Rules
- Field Service must be enabled to access TimeSheetTemplateAssignment. Users must have the Customize Application and Time Sheet Template permissions.

## Fields

### AssignedToId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The ID of the user profile assigned to the time sheet template.
- **Relationship name:** AssignedTo
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profile.html)

### TimeSheetTemplateId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The ID of the associated time sheet template.
- **Relationship name:** TimeSheetTemplate
- **Relationship type:** masterdetail
- **Refers to:** [TimeSheetTemplate](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-timesheettemplate.html)

