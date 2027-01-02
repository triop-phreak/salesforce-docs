---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9d7b0a4259e3c5370725993a504bad859a7064027bc74a371f323649cde8620
title: CustomHelpMenuSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-customhelpmenusection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customhelpmenusection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d50baa9abe5d8121453fe246720d7228a2f48c325a97312402571eca50cb287
products:
  - Salesforce Platform
---

# CustomHelpMenuSection

Represents a section of the Lightning Experience help menu that the admin added to display custom, org-specific help resources.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Packaging Considerations

Although you can package custom Help Menu section information, the section won't appear in the Help Menu Setup page or the Help Menu user interface of orgs where the package is installed. Instead, customers must view the data in the CustomHelpMenuItem and CustomHelpMenuSection objects and then manually add resources on the Help Menu Setup page.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the custom help section in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The label corresponds to section title in the user interface. Limit: 80 characters.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Language of the label. Possible values are:

- da (Danish)
- de (German)
- en_US (English)
- es (Spanish)
- es_MX (Spanish (Mexico))
- fi (Finnish)
- fr (French)
- it (Italian)
- ja (Japanese)
- ko (Korean)
- nl_NL (Dutch)
- no (Norwegian)
- pt_BR (Portuguese (Brazil))
- ru (Russian)
- sv (Swedish)
- th (Thai)
- zh_CN (Chinese (Simplified))
- zh_TW (Chinese (Traditional))
- **Possible values:**
  - **da (Danish)** — da (Danish)
  - **de (German)** — de (German)
  - **en_US (English)** — en_US (English)
  - **es (Spanish)** — es (Spanish)
  - **es_MX (Spanish (Mexico))** — es_MX (Spanish (Mexico))
  - **fi (Finnish)** — fi (Finnish)
  - **fr (French)** — fr (French)
  - **it (Italian)** — it (Italian)
  - **ja (Japanese)** — ja (Japanese)
  - **ko (Korean)** — ko (Korean)
  - **nl_NL (Dutch)** — nl_NL (Dutch)
  - **no (Norwegian)** — no (Norwegian)
  - **pt_BR (Portuguese (Brazil))** — pt_BR (Portuguese (Brazil))
  - **ru (Russian)** — ru (Russian)
  - **sv (Swedish)** — sv (Swedish)
  - **th (Thai)** — th (Thai)
  - **zh_CN (Chinese (Simplified))** — zh_CN (Chinese (Simplified))
  - **zh_TW (Chinese (Traditional))** — zh_TW (Chinese (Traditional))

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The name of the resource. Specify up to 100 characters.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

