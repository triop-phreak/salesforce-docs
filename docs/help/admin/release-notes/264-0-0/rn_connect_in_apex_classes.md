---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd27a4963f0d7de6f2b2def422df9a789b7b48adbe9fd8de328a73ab8c57041
title: New Connect in Apex Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_connect_in_apex_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48cc41f5a4cc7c9e2ea9006045414feed3875955d815baa80c51dfbef42ddace
description: These classes are new.
products:
  - Cross Cloud
release: "264"
---
# New Connect in Apex Classes

These classes are new.

## Salesforce CMS

These new methods are in the `ConnectApi.ManagedContent` class.

Asynchronously bulk delete managed content folders and items for a managed content space.

Use the `deleteContents(contentSpaceId, ManagedContentItemsDeleteInputParam)` method.

New input class: `ConnectApi.ManagedContentItemsDeleteInput`

New output class: `ConnectApi.ManagedContentItemsDeleteOutput`

Expose managed content as metadata

Use the `exposeContentsAsMetadata(input)` method.

New input class: `ConnectApi.ManagedContentMetadataCollectionInput`

New output class: `ConnectApi.ManagedContentMetadataCollection`

Get a single managed content item for a managed content space

Use the `getManagedContentSingleItemContent(contentSpaceId, contentTypeFQN)` method.

Get information about a managed content import or export job

Use the `getContentJob(jobId)` method.

New output class: `ConnectApi.ManagedContentJob`

These new methods are in the `ConnectApi.ManagedContentDelivery` class.

Get collection metadata for a channel

Use the `getCollectionMetadataForChannel(channelId, collectionKeyOrId, expandMetadata, language)` method.

Get collection metadata for an Experience Cloud site

Use the `getCollectionMetadataForSite(siteId, collectionKeyOrId, expandMetadata, language)` method.

Get a managed content rendition for a channel

Use the `getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType)` method.

New output class: `ConnectApi.ManagedContentDeliveryRendition`

Get a managed content rendition in a specified language for a channel

Use the `getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType, language)` method.

New output class: `ConnectApi.ManagedContentDeliveryRendition`

This new method is in the `ConnectApi.ManagedContentSpaces` class.

Delete a managed content space

Use the `deleteManagedContentSpace(contentSpaceId)` method.

New output class: `ConnectApi.ManagedContentSpaceDeleteRepresentation`