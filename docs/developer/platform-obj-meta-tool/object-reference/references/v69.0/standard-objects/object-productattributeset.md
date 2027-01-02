---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26b8669ce5790d41a457a32ae26c019916602a925375fe6a24c62af11b752d5d
title: ProductAttributeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productattributeset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattributeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ec6c2fd528d17294b7d4d44a79b6be384b97756e8987cad0cc16697fc387e7b
products:
  - Salesforce Platform
---
# ProductAttributeSet

Represents a group of attributes that can be associated with a product.

## Version

Introduced in API version 50.0.

## Supported Calls

`create`, `delete`, `describeSObjects()`, `query()`, `retrieve()`, `update`, `upsert`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access products.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Text description of the product attribute set.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Possible values are: da —Danish de —German en_US —English es Spanish es_MX —Spanish (Mexico) fi —Finnish fr —French it —Italian ja —Japanese ko —Korean nl_NL —Dutch no —Norwegian pt_BR —Portuguese (Brazil) ru —Russian sv —Swedish th —Thai zh_CN —Chinese (Simplified) zh_TW —Chinese (Traditional)
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es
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
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label of the product attribute set.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

