---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51bcb0fa3cec302ee807d458dad5389699ce4c6c20e01b20c84f7629cbc2d5b1
title: ActiveProfileMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-activeprofilemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activeprofilemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5d1258ac178b704a6084aa99ebcdb95ce20666dc3cccdc3c01f1a82344ce4b9
products:
  - Salesforce Platform
---
# ActiveProfileMetric

Represents the profile associated with the active, assigned, and purchased user licenses.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActiveUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this profile who have logged in within the last 30 days.

### AssignedUserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of users assigned this profile.

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date that profile metrics were collected.

### ProfileId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the profile.

This is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### UserLicenseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user license.

This is a relationship field.
- **Relationship name:** UserLicense
- **Relationship type:** relationship
- **Refers to:** [UserLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlicense.html)

