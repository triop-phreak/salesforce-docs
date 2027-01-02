---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26188e7280ae828cafb30bb8cf3d8c2a20306ff78cdec27b79da617d91f976d0
title: DuplicateJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-duplicatejobdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-duplicatejobdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec470595d3ab613e043ba3fb082bcd3d74edbbe2571160d35f5ff76c5b5a524e
products:
  - Salesforce Platform
---
# DuplicateJobDefinition

Setup object defining a job that identifies duplicate record items globally.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the DuplicateJobDefinition.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language in the user’s personal settings.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the DuplicateJobDefinition.

### SobjectSubtype

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The object subtype. Valid values are `PersonAccount` and `None`.
- **Possible values:**
  - **None** — None (default)
  - **PersonAccount** — Person Account
- **Default value:** None

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The object type:`Account`, `Contact`, or `Lead`.

