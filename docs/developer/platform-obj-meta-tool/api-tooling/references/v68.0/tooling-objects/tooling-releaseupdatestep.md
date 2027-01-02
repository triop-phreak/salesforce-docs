---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea7ffe75d92dc47ce9c997ce604e54dbecc2abfa9da9785cd6bd2b8a96981231
title: ReleaseUpdateStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-releaseupdatestep.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-releaseupdatestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d30fcd95da834fb395aa241c143a532f4e24ea5a1b2709c1e9957e442ac7edca
products:
  - Salesforce Platform
---
# ReleaseUpdateStep

Represents an individual release update step.

## Version

Introduced in API version 49.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To enable or disable release updates, users must have the Manage Release Updates or Customize Application permission.

## Fields

### Name

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the release update step.

### Number

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The corresponding number for this release update step.

### ReleaseUpdateId

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the related release update.

This field is a relationship field.

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the release update step.
- **Possible values:**
  - **Complete** — Complete
  - **Incomplete** — Incomplete
  - **Viewed** — Viewed
  - **Started** — Started
  - **New** — New

