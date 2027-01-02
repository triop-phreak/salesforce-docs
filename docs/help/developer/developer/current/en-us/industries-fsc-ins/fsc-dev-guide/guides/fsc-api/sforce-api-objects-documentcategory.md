---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e59ab95b720bb0242afea0eb2dce4611feb491db447e89bb12dd86df5d1a89a7
title: DocumentCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-documentcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-documentcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbcbc4cc5eb994497c1de4bb2716aaeb205c1d3c8004dda61703849dfe39e7fb
products:
  - Financial Services
---

# DocumentCategory

Represents a document category that's used to group the document checklist items. This object is available in API version 59.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The description for the document category.

### DeveloperName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The developer name of the document category.

### Language

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the document category.

### MasterLabel

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The master label of the document category.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values:

    -   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
    -   In organizations that are Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

