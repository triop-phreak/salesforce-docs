---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b7176677306bfb59e81d9a666d32818cc7a1c03d220497360c7a2e1017825fc
title: CnfgMgmtAssetStsQual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-cnfgmgmtassetstsqual.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-cnfgmgmtassetstsqual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5f91a91f6afc532a5e2334bebcb25bcd6dc1474d78473d4077c5eae2536d464
products:
  - Salesforce Platform
---
# CnfgMgmtAssetStsQual

## Version

Introduced in API version 67.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AssetStatusValue

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for the Configuration Management Asset Status Qualifier object.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the Configuration Management Asset Status Qualifier.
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
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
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
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the Configuration Management Asset Status Qualifier. In the UI, this field is MasterLabel.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### QualifierType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **PIM** — Product Item Mapping
  - **LT** — Lifecycle Transition
  - **LF** — Lifecycle Filter

### QualifierValue

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **QO** — Quantity Ordered
  - **QIT** — Quantity In Transit
  - **QOH** — Quantity On Hand
  - **QA** — Quantity Available
  - **QAL** — Quantity Allocated
  - **QSR** — Quantity Soft Reserved
  - **QD** — Quantity Damaged
  - **QOHO** — Quantity On Hold
  - **FOS** — Fulfillment Order Search
  - **FOA** — Fulfillment Order Assigned
  - **FOST** — Fulfillment Order Sent
  - **FOR** — Fulfillment Order Received
  - **ROS** — Return Order Search
  - **ROA** — Return Order Assigned
  - **ROST** — Return Order Sent
  - **ROR** — Return Order Received
  - **PTS** — Product Transfer Search
  - **PTA** — Product Transfer Assigned
  - **PTST** — Product Transfer Sent
  - **PTR** — Product Transfer Received
  - **DS** — Disposal Order Search
  - **DA** — Disposal Order Assigned
  - **DSV** — Disposal Order Ship to Vendor
  - **DU** — Disposal Order Unassigned
  - **DC** — Disposal Order Completed
  - **CDS** — Certificate of Disposal Search
  - **CDA** — Certificate of Disposal Assigned
  - **CDU** — Certificate of Disposal Unassigned

