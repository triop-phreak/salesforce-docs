---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6957b800ac54b00042a962dc5f6945382c7b6be3c0dbe76818a06af9000a0ce
title: ConnectApi.ManagedContentMetadataCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-metadata-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-metadata-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b46ce16ab5db4abed2da9911801f988463c047116f3105cb479998c4c7b5940
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentMetadataCollection

The results of exposing managed content as metadata.

| Property Name | Type                                                                                             | Description                                                                   | Available Version |
| ------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------- |
| `results`     | List\<[`ConnectApi.ManagedContentMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-metadata.md)> | List of exposed items, with one entry per unique identifier in request order. | 68.0              |

**See Also**

- [exposeContentsAsMetadata(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#exposecontentsasmetadatainput)
- [getCollectionMetadataForChannel(channelId, collectionKeyOrId, expandMetadata, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getcollectionmetadataforchannelchannelid-collectionkeyorid-expandmetadata-language)
- [getCollectionMetadataForSite(siteId, collectionKeyOrId, expandMetadata, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getcollectionmetadataforsitesiteid-collectionkeyorid-expandmetadata-language)
