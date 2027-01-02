---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67343111152beb11aabfa0c8a77e1d7071249cec8f2f4005366d15140a7218a1
title: DocumentCategoryDocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-documentcategorydocumenttype.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-documentcategorydocumenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9418b10dad5700ec9728c6e21e4058bb6ea6edc619e77ef351ae4c15739103
products:
  - Financial Services
---

# DocumentCategoryDocumentType

Represents a junction between Document Category and Document Type.  This object is available in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

    **note:** When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.


### DocumentCategoryId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The Document Category associated with this record.

    This field is a relationship field.

-   **Relationship Name**: DocumentCategory
-   **Relationship Type**: Lookup
-   **Refers To**: DocumentCategory

### DocumentTypeId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The Document Type associated with this record

    This field is a relationship field.

-   **Relationship Name**: DocumentType
-   **Relationship Type**: Lookup
-   **Refers To**: DocumentType

### Language

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the document category.

### MasterLabel

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The label for the picklist value that appears in the UI.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values:

    -   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
    -   In organizations that are Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

