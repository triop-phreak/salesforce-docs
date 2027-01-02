---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f6560866ea75f793e6932619dfa8664994cd15d15e5e5ca599298e395b96682
title: EmbeddedServiceResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-embeddedserviceresource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf91372a3dac6b696f370fc224ab0da5ee6019ab6e9768fb3815b5c14fdf5213
products:
  - Salesforce Platform
---
# EmbeddedServiceResource

Represents a mapping from an EmbeddedServiceCustomization record parent to a set of resources. Each resource is a set of customizations applied via an uploaded static resource for your Embedded Chat.

## Version

Introduced in API version 50.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ParentId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the EmbeddedServiceCustomization parent record. This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [EmbeddedServiceCustomization](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedservicecustomization.html)

### ResourceId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of an uploaded static resource. This is a relationship field.
- **Relationship name:** Resource
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-staticresource.html)

### ResourceType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The resource type to be customized.
- **Possible values:**
  - **SettingsFile** — SettingsFile
  - **ChatInvitation** — ChatInvitation

