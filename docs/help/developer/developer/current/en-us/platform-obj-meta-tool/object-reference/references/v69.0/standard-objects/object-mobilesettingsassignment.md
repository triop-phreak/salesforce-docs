---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9795ffab2ef1f8c98e8ce69aec15d4d671f31dcf3f4f16fac0a84a725b8ce1c0
title: MobileSettingsAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mobilesettingsassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobilesettingsassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d9f623a104942fbd70d319ce39171b1c85c4d280ad67a7dba614616acb2db44
products:
  - Salesforce Platform
---
# MobileSettingsAssignment

Represents the assignment of a particular field service mobile settings configuration to a user profile.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### FieldServiceMobileSettingsId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of a set of field service mobile settings.
- **Relationship name:** FieldServiceMobileSettings
- **Relationship type:** relationship
- **Refers to:** [FieldServiceMobileSettings](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldservicemobilesettings.html)

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the profile to associate with the set of field service mobile settings.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

