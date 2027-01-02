---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7401722fafeb31a950296dad5e28d819065a4e439a2108c042c3fcd0b4aa7692
title: SvcCatalogFulfillmentFlow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-svccatalogfulfillmentflow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-svccatalogfulfillmentflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37ab684c8a404b9767e7e8481104be6343a43c5855351dea22141b15c696e62a
products:
  - Salesforce Platform
---

# SvcCatalogFulfillmentFlow

Represents the flow associated with a specific catalog item in the Service Catalog.

## Version

Introduced in API version 53.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Available to customers with Employee Productivity Plus or IT Service Center add-ons.

## Fields

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Free-text description of the fulfillment flow.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Developer name for this fulfillment flow.

### FlowId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The flow represented by this SvcCatalogFulfillmentFlow.

This is a relationship field.
- **Relationship name:** Flow
- **Relationship type:** relationship
- **Refers to:** [FlowDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowdefinition.html)

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 53.0
- **Description:** The full name of the fulfillment flow. This name has the following requirements:

- It must be unique across the org.
- It must contain only alphanumeric characters and underscores.
- It must begin with a letter.
- It must not include spaces.
- It must not end with an underscore.
- It must not contain two consecutive underscores.

Query this field only if the query result contains up to one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Icon

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for future use.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the Service Catalog Fulfillment Flow.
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
- **Description:** Describes the manageable state of a fulfillment flow that is contained in a package.
- **Possible values:**
  - **beta** — beta — Managed-Beta
  - **deleted** — deleted — Managed-Proposed-Deleted
  - **deprecated** — deprecated — Managed-Proposed-Deprecated
  - **deprecatedEditable** — deprecatedEditable — SecondGen-Installed-Deprecated
  - **installed** — installed — Managed-Installed
  - **installedEditable** — installedEditable — SecondGen-Installed-Editable
  - **released** — released — Managed-Released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The primary label for the fulfillment flow record.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 53.0
- **Description:** The fulfillment flow’s metadata. Query this field only if the query result contains up to one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace associated with this fulfillment flow.

