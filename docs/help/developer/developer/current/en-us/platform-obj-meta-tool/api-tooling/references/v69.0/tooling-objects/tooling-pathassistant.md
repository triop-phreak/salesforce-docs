---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6825922c6d906ea298c274c37c5c75803d264db21f98a704805c2f4b8363e249
title: PathAssistant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-pathassistant.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pathassistant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8099dac98be20370308f32efef9b3d5def66988f22097f88c2abc81a6b9532d
products:
  - Salesforce Platform
---

# PathAssistant

Represents a Path.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the path in the API.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 36.0
- **Description:** The name of the path in the Metadata API.

Query this field only if the query result contains no more than 1 record. Otherwise, an error is returned. If more than 1 record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsActive

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** Indicates whether the path is active (true) or inactive (false).
- **Default value:** false

### IsMasterRecordType

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** Indicates whether this path is for the main record type (true) or not (false).
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the path. Valid values are:

- Chinese (Simplified): `zh_CN`
- Chinese (Traditional): `zh_TW`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_US`
- Finnish: `fi`
- French: `fr`
- German: `de`
- Italian: `it`
- Japanese: `ja`
- Korean: `ko`
- Norwegian: `no`
- Portuguese (Brazil): `pt_BR`
- Russian: `ru`
- Spanish: `es`
- Spanish (Mexico): `es_MX` Spanish (Mexico) defaults to Spanish for customer-defined translations.
- Swedish: `sv`
- Thai: `th` The Salesforce user interface is fully translated to Thai, but Help is in English.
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
- **Description:** Label for this path.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 36.0
- **Description:** Path metadata from the msn namespace.

Query this field only if the query result contains no more than 1 record. Otherwise, an error is returned. If more than 1 record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

This field can’t be accessed unless the logged-in user has the “Customize Application” permission.

### SobjectProcessField

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 36.0
- **Description:** Name of the picklist field which determines the steps you can use in the path.

For example, OpportunityStage in the case of opportunities or LeadStatus in the case of leads.

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 36.0
- **Description:** The object this path relates to. Valid values are: `Opportunity`, `Lead`, `Quote`, or the API name of a custom object.

