---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd9c709fdbf3a6bd6f991713e84a6bbf1b0e9b9f6a7b064f4478bd6a2f62d744
title: RecordAlertDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalertdatasource.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalertdatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa40e175d8354e8c61a886895b77b1c8c67ca192b3346ca9141145c5a1965d95
products:
  - Industry Solutions
---

# RecordAlertDataSource

Represents an internal or external source for record alert data. This object is available in API version 54.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApexClassId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: An Apex class to be used as the data source.

  This field is a relationship field.

- **Relationship Name**: ApexClass
- **Relationship Type**: Lookup
- **Refers To**: ApexClass

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: A unique name of a record alert data source.

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record alert data source is active.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The language of the record alert data source.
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
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: A unique name of a record alert data source.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A namespace prefix associated with this object.

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the type of active data source that's used to retrieve a record alert.
- **Possible values**:

  - `APEX`
  - `BusinessRulesEngine`—Business Rules Engine
