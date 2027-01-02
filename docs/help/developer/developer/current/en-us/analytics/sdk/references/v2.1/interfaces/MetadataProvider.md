---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74ccb361bee74f03ded0a46586d6d3ab606cfde5314acef0b60e477e2ebc02da
title: "Interface: MetadataProvider"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/interfaces/MetadataProvider.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/MetadataProvider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 745c5574b33648c0ab9d73cdfad2519c9ac7a4656cb5ba69e16915b8e5f269bd
products:
  - Tableau Next
---
# Interface: MetadataProvider

An interface for components that support metadata operations.
Components implementing this interface can retrieve component metadata.

## Methods

### getMetadata()

> **getMetadata**(): `Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

Returns the component metadata.
Use this to get information about the embedded component, such as its name, description, and configuration.

#### Returns

`Promise`\<[`ComponentMetadata`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/ComponentMetadata.md)\>

A promise that resolves to the ComponentMetadata object.
