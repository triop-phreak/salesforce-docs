---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0a824cf6e920085b9bb491fbfebc613ca8b4c2ee1d2fb5943add95bd70f2969
title: InsPolicyAssetAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicyassetattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicyassetattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd2697df0a9ac7d69f14139809176c462b55504c605f9bdb346a13a9633db49e
products:
  - Financial Services
---

# InsPolicyAssetAttribute

Represents attributes for insurance policy asset. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the Insurance Policy Asset Attribute.

  This field is a relationship field.

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the Insurance Policy Asset Attribute.

  This field is a relationship field.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### InsurancePolicyAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy asset associated with the Insurance Policy Asset Attribute.

  This field is a relationship field.
