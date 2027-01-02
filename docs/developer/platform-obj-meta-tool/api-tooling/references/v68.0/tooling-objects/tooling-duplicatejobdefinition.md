---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75cd1c4e2ae0a50b2ef71e55d18dcfdd16010541789521e4ee01081a18257cdc
title: DuplicateJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-duplicatejobdefinition.md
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

