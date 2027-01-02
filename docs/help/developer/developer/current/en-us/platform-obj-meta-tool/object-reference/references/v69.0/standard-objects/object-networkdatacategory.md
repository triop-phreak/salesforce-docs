---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a72880e61445a820d563a71b2ecd5e4d28cf6aa4050135b5b9609bb3550cacb
title: NetworkDataCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-networkdatacategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkdatacategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05c946c4588b5f556063e853d8b86c410390c507db4632645b2c6e0eebf6ffed
products:
  - Salesforce Platform
---
# NetworkDataCategory

Represents data categories in Lightning Web Runtime (LWR) Experience Cloud Sites.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only when your org has Digital Experiences and Knowledge or Service Catalog enabled.

## Fields

### DataCategoryGroupName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the data category group that contains one or more data categories.

### DataCategoryLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

### DataCategoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the data category.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Description of the data category.

### ImageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Image associated with the data category.

This field is a relationship field.
- **Relationship name:** Image
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Label

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the data category shown in the UI.

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the associated Experience site.

This field is a relationship field.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

