---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a9237f454173091d6a0940fee795e571163bc4f424199a8e7eefff63f67f8e4
title: DuplicateRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-duplicaterule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicaterule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab14bbe1bf963428006ec109cbeca65630fa6c47907529b749128de2e68e3efe
products:
  - Salesforce Platform
---
# DuplicateRule

Represents a duplicate rule for detecting duplicate records.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `describeLayout()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name for the duplicate rule.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 35.0
- **Description:** Indicates whether a duplicate rule is active (`true`) or not (`false`). This field is read only.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language for the duplicate rule.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for the duplicate rule.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SobjectSubtype

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 39.0
- **Description:** The subtype of object the duplicate rule is defined for.

The default value is `None`.
- **Possible values:**
  - **None** — None (default)
  - **PersonAccount** — PersonAccount
- **Default value:** None

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of object the duplicate rule is defined for.
- **Possible values:**
  - **Account** — Account
  - **Contact** — Contact
  - **Individual** — Individual
  - **Lead** — Lead

## Usage

You can use the API to view a duplicate rule’s details. To create, edit, or delete duplicate rules, use the UI.

Use DuplicateRule to get the sObject type.

DuplicateRule is unavailable in some orgs.

