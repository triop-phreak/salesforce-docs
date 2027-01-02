---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57cb4728eaf205b9b1602f389ca3c7b534f7a29f5fb083393ef60e9220b67aa5
title: IndvApplnItemProdtAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-indvapplnitemprodtattr.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-indvapplnitemprodtattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acc087dd5f2abb45f570deebcfb14f716bdc99b756ac5c74a9265726ec307df2
products:
  - Energy and Utilities
---

# IndvApplnItemProdtAttr

Each row represents a virtual object that stores the product attribute key-value pairs for Individual Application Item. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

This object is available only when you have read access to [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html), [IndividualApplicationItem](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-individualapplicationitem.html), [AttributePicklist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html), and [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html) objects.

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the attribute definition for this individual application item product attribute.

This field is a relationship field.

- **Relationship Name**: AttributeDefinition
- **Refers To**: AttributeDefinition

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute definition for this individual application item product attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the attribute picklist value if the attribute is a picklist type.

This field is a relationship field.

- **Relationship Name**: AttributePicklistValue
- **Refers To**: AttributePicklistValue

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Stores the value of the order item attribute.

### ExternalId

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An auto-generated ID of the attribute record saved in an external system.

### IndividualApplicationItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent individual application item associated with the individual application item product attribute.

This field is a relationship field.

- **Relationship Name**: IndividualApplicationItem
- **Relationship Type**: Master-detail
- **Refers To**: IndividualApplicationItem (the master object)
