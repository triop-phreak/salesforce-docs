---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c638ae04d6da5df230fee07186d9653190ddde7f9c155400663645b8c7f502dd
title: ActiveProfileMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-activeprofilemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activeprofilemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd5862ab30eaea93e360e35445d2ceff5b19be447d813b8762a0afa755452cea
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

