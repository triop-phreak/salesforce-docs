---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a192913a63bdf6f5d0e127b678e336461dedde31863b70a5befdb9495499f277
title: ProductSpecificationRecType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/sforce-api-objects-productspecificationrectype.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productspecificationrectype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66bef6ad3ef45055b51fe472bfe3cacc459ce088fde0c865a0239987188af62a
products:
  - Revenue Cloud
---

# ProductSpecificationRecType

Represents the relationship between industry-specific product specifications and the product record type. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Product Catalog Management must be enabled to access this object.

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the ProductSpecificationRecType object in the API. The name:

-   must be 40 characters or fewer.
-   can contain only underscores and alphanumeric characters.
-   must begin with a letter.
-   can contain only underscores and alphanumeric characters.
-   can’t include spaces
-   can’t end with an underscore
-   can’t contain 2 consecutive underscores

### IsCommercial

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product is sold commercially (`true`) or not (`false`)

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the Product Specification Record Type.

Possible values are:

-   `da`—Danish
-   `de`—German
-   `en_US`—English
-   `es`—Spanish
-   `es_MX`—Spanish (Mexico)
-   `fi`—Finnish
-   `fr`—French
-   `it`—Italian
-   `ja`—Japanese
-   `ko`—Korean
-   `nl_NL`—Dutch
-   `no`—Norwegian
-   `pt_BR`—Portuguese (Brazil)
-   `ru`—Russian
-   `sv`—Swedish
-   `th`—Thai
-   `zh_CN`—Chinese (Simplified)
-   `zh_TW`—Chinese (Traditional)

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Label for this Product Specification Record Type value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName`

The namespace prefix can have one of the following values.

-   In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
-   In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ProductSpecificationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The product specification type that's associated with the record type.

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the record type that's associated with the product specification type.

This field is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

