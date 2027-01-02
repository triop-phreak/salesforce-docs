---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd211d085e17bfd64947955d4e05afa491dfb4c872e8750e940a7e1ffebeaf7c
title: RecordAlertTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalerttemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalerttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83da20e78408da9cdc159de21b37ccbe9fdc3c2051c939d97c47b3988257368b
products:
  - Industry Solutions
---

# RecordAlertTemplate

A template that is shown in the Alerts FlexCard when the expression set requirements are met. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A detailed description of the record's rule template.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A unique name of a record alert template.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the record alert template.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: A unique name of a record alert template.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A namespace prefix associated with this object.

### RecordAlertCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category for the alert.

  This field is a relationship field.

- **Relationship Name**: RecordAlertCategory
- **Relationship Type**: Lookup
- **Refers To**: RecordAlertCategory

### Subject

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A short description of the record's rule template.
