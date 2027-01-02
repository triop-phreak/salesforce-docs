---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 983f4fb6daeefe97209e4c8d30eb3d72551bf3284b30426ede67fd44878ffd73
title: AITrustAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aitrustattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aitrustattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d40bbd4753b824eca924783039bdea3e9d505bd581cd915901f153f00b63c55b
products:
  - Salesforce Platform
---
# AITrustAttribute

An AI trust attribute within AI applications. Admins can use this object to fine tune the detection and masking of sensitive information.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeSubtype

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Attribute subtype. The values depend on the attribute type.

### AttributeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The trust attribute type.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ISO 3166 country code.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The attribute description.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the AI Trust attribute.

### LanguageCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ISO 639 language code.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this AI Trust attribute value. This display value is the internal label that doesn't get translated.

