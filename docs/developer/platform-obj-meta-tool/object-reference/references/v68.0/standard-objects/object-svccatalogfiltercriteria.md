---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbe072e17059d30e194ccbb083823d5bbf3f0ebb91c04505e4af75bed1180ee7
title: SvcCatalogFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-svccatalogfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef573414764f3f9510b2ff537770c23c279bfb52fee2ef69cfe913b144aeb459
products:
  - Salesforce Platform
---
# SvcCatalogFilterCriteria

Represents an eligibility rule that determines if a Service Catalog user has access to a catalog item.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To access this object, get the Service Catalog Access permission set license.

## Fields

### CriteriaRelation

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Specifies whether all conditions or at least one condition must be met for the eligibility rule to apply.
- **Possible values:**
  - **AllConditionsAreMet**
  - **AnyConditionIsMet**

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** A description that states the restriction placed on a user’s access to a catalog items eligibility.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can’t include spaces
- can’t end with an underscore
- can’t contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### FullName

- **Type:** string
- **Properties:** Create, Group, Nillable
- **Description:** The full API name of the eligibility rule.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies if the eligibility rule is active.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Supported languages for eligibility rules
- **Possible values:**
  - **da** — Danish
  - **de** — German
  - **en_US** — English
  - **es** — Spanish
  - **es_MX** — Spanish (Mexico)
  - **fi** — Finnish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **ko** — Korean
  - **nl_NL** — Dutch
  - **no** — Norwegian
  - **pt_BR** — Portuguese (Brazil)
  - **ru** — Russian
  - **sv** — Swedish
  - **th** — Thai
  - **zh_CN** — Chinese (Simplified)
  - **zh_TW** — Chinese (Traditional)

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes the manageable state of a catalog item that is contained in a package.
- **Possible values:**
  - **beta** — Managed-Beta
  - **deleted** — Managed-Proposed-Deleted
  - **deprecated** — Managed-Proposed-Deprecated
  - **deprecatedEditable** — SecondGen-Installed-Deprecated
  - **installed** — Managed-Installed
  - **installedEditable** — SecondGen-Installed-Editable
  - **released** — Managed-Released
  - **unmanaged** — Unmanaged

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label of the eligibility rule record.

### Metadata

- **Type:** complexvalue
- **Properties:** Create, Nillable, Update
- **Description:** The metadata type associated with the SvcCatalogFilterCriteria object.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with the eligibility rule. It identifies the package namespace when the rule is part of a managed package.

### NumOfRelatedItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of catalog items that has the eligibility rule.

