---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aee7df0661d7ab3a06bf2668b25576b600decdb28543ce9f05c2a6e48a945d49
title: ExternalClientApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-externalclientapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d580d74f1c24c5d03f7bf9061d7c2b2195bce87109fec0fb718ebe2fef307a7
products:
  - Salesforce Platform
---
# ExternalClientApplication

For internal use only.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `retrieve()`, `search()`

## Fields

### ContactEmail

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort

### ContactPhone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort

### Description

- **Type:** string
- **Properties:** Filter, Nillable, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### DistributionState

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0

### IconUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

### InfoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the External Client Application.

### LogoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

### ManagedType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label for this External Client Application value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### OrgScopedExternalApp

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### Version

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 57.0

