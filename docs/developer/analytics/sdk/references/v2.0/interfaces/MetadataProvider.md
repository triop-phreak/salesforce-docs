---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb8cae68e495093a00c169a9ce3bf57d4ff2cf85ef61c9fffb6325b822ae282f
title: "Interface: MetadataProvider"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/interfaces/MetadataProvider.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/MetadataProvider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28bd86ed2989f602dc6dc38d8174ad209923d6f79bb44c2d7c6417e91561d5ca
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

A promise that resolves to the `ComponentMetadata` object.
