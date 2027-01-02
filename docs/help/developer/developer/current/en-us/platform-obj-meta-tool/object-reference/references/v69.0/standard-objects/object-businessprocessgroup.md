---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0514e98edefd63e2034b8cff8ae6d9ec19d8e7e8878e17547d66e15cc2955706
title: BusinessProcessGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businessprocessgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessprocessgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7219284ab2c9ab3c60051418a19b10b7c38fac198c914ecc5c4460d658a9e7ec
products:
  - Salesforce Platform
---

# BusinessProcessGroup

Setup object that stores information about customer lifecycle maps. Customer lifecycle maps are used to track the scores provided by customers across their lifecycle using Salesforce Surveys.

## Version

Introduced in API version 48.0.

This object is reserved for internal use, and is available in API version 49.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CustomerSatisfactionMetric

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** Represents the question type that measures the customers' Net Promote Score or satisfaction score across their lifecycle.
- **Possible values:**
  - **NPS** — NPS
  - **Rating** — Rating

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Description of the customer lifecycle map.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Developer name the customer lifecycle map.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the MasterLabel.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label of the customer lifecycle map.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

