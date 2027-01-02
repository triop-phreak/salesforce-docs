---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3d5caa501c596f596199f0cc26c42a8444402c4b5f5232f7abbfa7df389402b
title: MatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-matchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-matchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed2d04eabc079d08ab2d57dc7192616cdbe714d3c1966cc2fb59292972f8cd60
products:
  - Salesforce Platform
---

# MatchingRule

Setup object specifying a MatchingRule to use with DuplicateJob instances that share a DuplicateJobDefinition.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### BooleanFilter

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Boolean logic between conditions for the MatchingRule.

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the MatchingRule.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The developer name for the MatchingRule.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language in the user’s personal settings.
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

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The label of the MatchingRule.

### MatchEngine

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** This field can contain one value: the match engine used by the matching rule. Valid values are `ExactMatchEngine` and `FuzzyMatchEngine`. Default value is `ExactMatchEngine`.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object.

### RuleStatus

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The status of the MatchingRule. Valid values are `Active` or `Inactive`.
- **Possible values:**
  - **Inactive** — Inactive (default)
  - **DeactivationFailed** — Deactivation Failed
  - **Activating** — Activating
  - **Deactivating** — Deactivating
  - **Active** — Active
  - **ActivationFailed** — Activation Failed
- **Default value:** Inactive

### SobjectSubtype

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 39.0
- **Description:** The object subtype. Valid values are `Person Account` or `None`.
- **Possible values:**
  - **None** — None (default)
  - **PersonAccount** — Person Account
- **Default value:** None

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The object type:`Account`, `Contact`, or `Lead`.

