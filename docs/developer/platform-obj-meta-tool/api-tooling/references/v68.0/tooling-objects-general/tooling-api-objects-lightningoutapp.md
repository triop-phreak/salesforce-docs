---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18fe639b727b7dc40db7db8280f6c82e7d7d65787b4d9280532516c2cf02ec46
title: LightningOutApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-lightningoutapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-lightningoutapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f6d795ea9aef9687e0a02ceca82e7bf6f0c491667c67f1b0a44caa63f3d5e76
products:
  - Salesforce Platform
---

# LightningOutApp

Represents a Lightning Out 2.0 application. With a Lightning Out 2.0 app, you can embed Lightning web components (LWC) into external applications. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ApplicationName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the Lightning Out 2.0 app.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique API name of the Lightning Out 2.0 app.

### IsEnabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the Lightning Out 2.0 app is enabled (`true`) or disabled (`false`). If the app is disabled, then user authentication fails and the embedded components don’t load in the external app.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the `LightningOutApp`.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ​A user-friendly name for the `LightningOutApp`, which is defined when the `LightningOutApp` is created.

## Usage

See [Extend Salesforce to External Apps with Lightning Out 2.0 ](https://help.salesforce.com/s/articleView?id=platform.lightning_out_intro.htm&language=en_US&type=5) in Salesforce Help and [Use Components Outside Salesforce with Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.html) in the _Lightning Web Components Developer Guide_.
