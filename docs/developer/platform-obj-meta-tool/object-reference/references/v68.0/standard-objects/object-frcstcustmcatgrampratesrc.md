---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5636ca22c87159145f69891efb5f8e8599c469e55c593a9ec44b22ebc9e0f19
title: FrcstCustmCatgRampRateSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-frcstcustmcatgrampratesrc.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-frcstcustmcatgrampratesrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bdf7b37515a4bd0a9c24f2c7c30e6a7e7c5b3dcae40b55ef6418b506786deab
products:
  - Salesforce Platform
---
# FrcstCustmCatgRampRateSrc

Represents the total contract value used for custom bulk adjustments.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### BaseValueFrcstSrcDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The DMO that contains the field in which the total contract value exists. This field is a relationship field.
- **Relationship name:** BaseValueFrcstSrcDefinition
- **Relationship type:** relationship
- **Refers to:** [ForecastingSourceDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsourcedefinition.html)

### BaseValueSourceFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** BaseValueSourceField
- **Relationship type:** relationship
- **Refers to:** CustomFieldDefinition

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can’t include spaces
- can’t end with an underscore
- can’t contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### ForecastingCustomCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the forecasting custom category.

This field is a relationship field.
- **Relationship name:** ForecastingCustomCategory
- **Relationship type:** relationship
- **Refers to:** [ForecastingCustomCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomcategory.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the FrcstCustmCatgRampRateSrc.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for this FrcstCustmCatgRampRateSrc value. This display value is the internal label that doesn't get translated.

