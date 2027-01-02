---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61a0c55d73802f73d0307f440e48ef21e8c7bd8866ce3445748e7072b726be31
title: RecordTypeLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recordtypelocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordtypelocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de9cf4c56e3fab55b074f0716936d69b2574c77ede6b38cb5ff3a589e8a487d0
products:
  - Salesforce Platform
---

# RecordTypeLocalization

Represents the translated value of a label for a record type when the Translation Workbench is enabled for your organization.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Your organization must be using Professional, Enterprise, Developer, Unlimited, or Performance Edition and be enabled for the Translation Workbench.
- To view this object, you must have the “View Setup and Configuration” permission.

## Fields

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language for this translated label.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the RecordType associated with the label that is being translated.
- **Relationship name:** Parent
- **Relationship type:** relationship

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Sort, Update
- **Description:** The actual translated label for the record type. Label is **Translation**.

## Usage

Use this object to translate the labels of your record types into other supported languages.

