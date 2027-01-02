---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8224c34cb0a9608da8fc3db084c98d7fcdcaa4f0a23cdea9a1eb4e7eb66ce8dc
title: ActivePermSetLicenseMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-activepermsetlicensemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activepermsetlicensemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d81be9afcd97ed44a7f4968f7d115de03c177e2efcc5c4e7b06c5e33f00f50e
products:
  - Salesforce Platform
---
# ActivePermSetLicenseMetric

Represents the number of active, assigned, and purchased permission set licenses in the org.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActiveUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this permission set license who have logged in within the last 30 days.

### AssignedUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this permission set license.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The unique name of this permission set license object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The label of the permission set license.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date that permission set license metrics were collected.

### PermissionSetLicenseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the permission set license.

This is a relationship field.
- **Relationship name:** PermissionSetLicense
- **Relationship type:** relationship
- **Refers to:** [PermissionSetLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicense.html)

### TotalLicenses

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The total number of this permission set licenses that are available to your org.

