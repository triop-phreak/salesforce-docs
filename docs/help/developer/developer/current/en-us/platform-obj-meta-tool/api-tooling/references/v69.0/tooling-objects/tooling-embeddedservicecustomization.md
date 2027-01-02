---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3054ef51ad08aa0be324cce4bed7c18a77ade4e01bca99c7f43126b99b0fb0b
title: EmbeddedServiceCustomization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-embeddedservicecustomization.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedservicecustomization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bf0df0ae9464a5bfa5dd7c3a8b919e4f470f175ca11e42f55ca59c4046f40ed
products:
  - Salesforce Platform
---
# EmbeddedServiceCustomization

Represents a mapping between the EmbeddedServiceCustomization record parent and the EmbeddedServiceConfiguration or EmbeddedServiceMenuSettings, for a set of Embedded Service resources. Each resource is set of customizations applied via an uploaded static resource for your Embedded Chat.

## Version

Introduced in API version 50.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### CustomizationName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the custom set of resources you create for your embedded component.

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used to describe a set of custom resources.

### ParentId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the EmbeddedServiceConfig or EmbeddedServiceMenuSettings parent record. This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.html), [EmbeddedServiceMenuSettings](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedservicemenusettings.html)

