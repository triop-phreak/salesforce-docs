---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23655ab81238ce5fc6b7841772470ba3183fb794c0e16749c5bd0f4100d2fd04
title: ManagedContentDelivery Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-managedcontentdelivery-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentdelivery-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a9b2917eb64a7570358b719d49a90a555e8871dda337289e676f18e5e68f003
products:
  - Salesforce Platform
---

# ManagedContentDelivery Class

Get channels. Get collection items. Get managed content. Get a managed content rendition.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ManagedContentDelivery Methods

These methods are for `ManagedContentDelivery`. All methods are static.

- **[getChannels(pageParam, pageSize)](#getchannelspageparam-pagesize)**

  Get managed content delivery channels for the context user.

- **[getCollectionItemsForChannel(channelId, collectionKeyOrId, language)](#getcollectionitemsforchannelchannelid-collectionkeyorid-language)**

  Get collection items for a channel.

- **[getCollectionItemsForChannel(channelId, collectionKeyOrId, language, pageToken, pageSize)](#getcollectionitemsforchannelchannelid-collectionkeyorid-language-pagetoken-pagesize)**

  Get a page of collection items for a channel.

- **[getCollectionItemsForSite(siteId, collectionKeyOrId, language)](#getcollectionitemsforsitesiteid-collectionkeyorid-language)**

  Get collection items for an Experience Cloud site.

- **[getCollectionItemsForSite(siteId, collectionKeyOrId, language, pageToken, pageSize)](#getcollectionitemsforsitesiteid-collectionkeyorid-language-pagetoken-pagesize)**

  Get a page of collection items for an Experience Cloud site.

- **[getCollectionMetadataForChannel(channelId, collectionKeyOrId, expandMetadata, language)](#getcollectionmetadataforchannelchannelid-collectionkeyorid-expandmetadata-language)**

  Get collection metadata for a channel.

- **[getCollectionMetadataForSite(siteId, collectionKeyOrId, expandMetadata, language)](#getcollectionmetadataforsitesiteid-collectionkeyorid-expandmetadata-language)**

  Get collection metadata for a site.

- **[getManagedContentDeliveryChannel(channelId)](#getmanagedcontentdeliverychannelchannelid)**

  Get a managed content delivery channel.

- **[getManagedContentForChannel(channelId, contentKeyOrId, showAbsoluteUrl)](#getmanagedcontentforchannelchannelid-contentkeyorid-showabsoluteurl)**

  Get a piece of published content for a channel.

- **[getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl)](#getmanagedcontentforchannelchannelid-contentkeyorid-language-showabsoluteurl)**

  Get a piece of published content in a specified language for a channel.

- **[getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl, referenceDepth, expandReferences, referencesAsList)](#getmanagedcontentforchannelchannelid-contentkeyorid-language-showabsoluteurl-referencedepth-expandreferences-referencesaslist)**

  Get a piece of published content in a specified language with references for a channel.

- **[getManagedContentForSite(siteId, contentKeyOrId, showAbsoluteUrl)](#getmanagedcontentforsitesiteid-contentkeyorid-showabsoluteurl)**

  Get a piece of published content for an Experience Cloud site.

- **[getManagedContentForSite(siteId, contentKeyOrId, language, showAbsoluteUrl)](#getmanagedcontentforsitesiteid-contentkeyorid-language-showabsoluteurl)**

  Get a piece of published content in a specified language for an Experience Cloud site.

- **[getManagedContentForSite(siteId, contentKeyOrId, language, showAbsoluteUrl, referenceDepth, expandReferences, referencesAsList)](#getmanagedcontentforsitesiteid-contentkeyorid-language-showabsoluteurl-referencedepth-expandreferences-referencesaslist)**

  Get a piece of published content in a specified language with references for an Experience Cloud site.

- **[getManagedContentsForChannel(channelId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)](#getmanagedcontentsforchannelchannelid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize-showabsoluteurl)**

  Get a collection of published contents for a channel.

- **[getManagedContentsForSite(siteId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)](#getmanagedcontentsforsitesiteid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize-showabsoluteurl)**

  Get a collection of published contents for an Experience Cloud site.

- **[getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType)](#getmanagedcontentrenditionforchannelchannelid-contentkeyorid-renditiontype)**

  Get a managed content rendition for a channel.

- **[getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType, language)](#getmanagedcontentrenditionforchannelchannelid-contentkeyorid-renditiontype-language)**

  Get a managed content rendition in a specified language for a channel.

### `getChannels(pageParam, pageSize)`

Get managed content delivery channels for the context user.

#### API Version

62.0

#### Available to Guest Users

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryChannelsRepresentation getChannels(Integer pageParam, Integer pageSize)`


#### Parameters

- _pageParam_

  - : Type: Integer

    Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

  - : Type: Integer

    Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryChannelsRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-channels.md)

### `getCollectionItemsForChannel(channelId, collectionKeyOrId, language)`

Get collection items for a channel.

#### API Version

56.0

#### Available to Guest Users

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionItems getCollectionItemsForChannel(String channelId, String collectionKeyOrId, String language)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionItems`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-collection-items.md)

#### Example

This example gets a collection of a custom content type that includes references to images and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentCollectionItems collection =
    ConnectApi.ManagedContentDelivery.getCollectionItemsForChannel('0apXXXXXXXXXXXXXXX','MCVXXXXXXXXXXXXXXXXXXXXXXXXX','en_US');

System.debug(collection.items); //before ApexWrapper is unwrapped

for(ConnectApi.ManagedContentCollectionItem item : collection.items)
{
	//unwrap ApexWrapper
	Map<String,Object> unwrappedItem = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(item.body.get('contentBody'));

	//replace the wrapped object with the unwrapped object
	item.body.put('contentBody', unwrappedItem);
}

System.debug(collection.items); //after ApexWrapper is unwrapped
```

### `getCollectionItemsForChannel(channelId, collectionKeyOrId, language, pageToken, pageSize)`

Get a page of collection items for a channel.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionItems getCollectionItemsForChannel(String channelId, String collectionKeyOrId, String language, Integer pageToken, Integer pageSize)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _pageToken_

  - : Type: Integer

    Integer specifying a page token of items. If you pass in null, the default value is 0, which returns the first page token.

- _pageSize_

  - : Type: Integer

    Number of items per page. Valid values are from 1 through 250. If you pass in null, the default size is 50.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionItems`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-collection-items.md)

### `getCollectionItemsForSite(siteId, collectionKeyOrId, language)`

Get collection items for an Experience Cloud site.

#### API Version

56.0

#### Available to Guest Users

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionItems getCollectionItemsForSite(String siteId, String collectionKeyOrId, String language)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionItems`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-collection-items.md)

#### Example

This example gets a collection of a custom content type that includes references to images and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentCollectionItems collection =
    ConnectApi.ManagedContentDelivery.getCollectionItemsForSite('0DMXXXXXXXXXXXXXXX','MCVXXXXXXXXXXXXXXXXXXXXXXXXX','en_US');

System.debug(collection.items); //before ApexWrapper is unwrapped

for(ConnectApi.ManagedContentCollectionItem item : collection.items)
{
	//unwrap ApexWrapper
	Map<String,Object> unwrappedItem = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(item.body.get('contentBody'));

	//replace the wrapped object with the unwrapped object
	item.body.put('contentBody', unwrappedItem);
}

System.debug(collection.items); //after ApexWrapper is unwrapped
```

### `getCollectionItemsForSite(siteId, collectionKeyOrId, language, pageToken, pageSize)`

Get a page of collection items for an Experience Cloud site.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionItems getCollectionItemsForSite(String siteId, String collectionKeyOrId, String language, Integer pageToken, Integer pageSize)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _pageToken_

  - : Type: Integer

    Integer specifying a page token of items. If you pass in null, the default value is 0, which returns the first page token.

- _pageSize_

  - : Type: Integer

    Number of items per page. Valid values are from 1 through 250. If you pass in null, the default size is 50.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionItems`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-collection-items.md)

### `getCollectionMetadataForChannel(channelId, collectionKeyOrId, expandMetadata, language)`

Get collection metadata for a channel.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionMetadata getCollectionMetadataForChannel(String channelId, String collectionKeyOrId, Boolean expandMetadata, String language)`


#### Parameters

- _channelId_

  - : Type: String

    ID of a channel.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _expandMetadata_

  - : Type: Boolean

    Specifies whether to expand the type metadata and get the schema (`true`) or not (`false`). If unspecified, the default value is `false`.

- _language_

  - : Type: String

    Language locale for the managed content, for example, en_US. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-metadata-collection.md)

### `getCollectionMetadataForSite(siteId, collectionKeyOrId, expandMetadata, language)`

Get collection metadata for a site.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentCollectionMetadata getCollectionMetadataForSite(String siteId, String collectionKeyOrId, Boolean expandMetadata, String language)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _collectionKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _expandMetadata_

  - : Type: Boolean

    Specifies whether to expand the type metadata and get the schema (`true`) or not (`false`). If unspecified, the default value is `false`.

- _language_

  - : Type: String

    Language locale for the managed content, for example, en_US. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

#### Return Value

Type: [`ConnectApi.ManagedContentCollectionMetadata`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-metadata-collection.md)

### `getManagedContentDeliveryChannel(channelId)`

Get a managed content delivery channel.

#### API Version

62.0

#### Available to Guest Users

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryChannelRepresentation getManagedContentDeliveryChannel(String channelId)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryChannelRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-channel.md)

### `getManagedContentForChannel(channelId, contentKeyOrId, showAbsoluteUrl)`

Get a piece of published content for a channel.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForChannel(String channelId, String contentKeyOrId, Boolean showAbsoluteUrl)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

#### Usage

This method returns content only if it's published in the default language of the channel. If you request content that isn’t published in the default language of the channel, you get a `ConnectApi.NotFoundException`. To get content for a channel in another language use [`getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl)`](#getmanagedcontentforchannelchannelid-contentkeyorid-language-showabsoluteurl) or [`getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl, referenceDepth, expandReferences, referencesAsList)`](#getmanagedcontentforchannelchannelid-contentkeyorid-language-showabsoluteurl-referencedepth-expandreferences-referencesaslist).

#### Example

This example gets a custom content type with an image reference and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentDeliveryDocument res =
    ConnectApi.ManagedContentDelivery.getManagedContentForChannel ('0apXXXXXXXXXXXXXXX','MCLXXXXXXXXXXXXXXXXXXXXXXXXX',true);

//before contentBody field ApexWrapper is unwrapped
system.debug(res.contentBody);

//unwrap contentBody field in res
Map<String,Object> contentBody = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(res.contentBody);

//after contentBody field ApexWrapper is unwrapped, but image field still wrapped
system.debug(contentBody);

//before image field ApexWrapper is unwrapped
system.debug(contentBody.get('Image'));

//unwrap Image field in contentBody
Map<String,Object> Image = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(contentBody.get('Image'));

//after image field ApexWrapper is unwrapped
system.debug(Image);

//replace wrapped primary_image in contentBody with unwrapped version
contentBody.put('Image', Image);

//after contentBody field ApexWrapper is unwrapped, with image field also unwrapped
system.debug(contentBody);

```

### `getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl)`

Get a piece of published content in a specified language for a channel.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForChannel(String channelId, String contentKeyOrId, String language, Boolean showAbsoluteUrl)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. The requested language must be added to the channel, otherwise, you get a `ConnectApi.NotFoundException`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

### `getManagedContentForChannel(channelId, contentKeyOrId, language, showAbsoluteUrl, referenceDepth, expandReferences, referencesAsList)`

Get a piece of published content in a specified language with references for a channel.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForChannel(String channelId, String contentKeyOrId, String language, Boolean showAbsoluteUrl, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. The requested language must be added to the channel, otherwise, you get a `ConnectApi.NotFoundException`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocument` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocument` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

### `getManagedContentForSite(siteId, contentKeyOrId, showAbsoluteUrl)`

Get a piece of published content for an Experience Cloud site.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForSite(String siteId, String contentKeyOrId, Boolean showAbsoluteUrl)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

#### Example

This example gets a custom content type with an image reference and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentDeliveryDocument res =
    ConnectApi.ManagedContentDelivery.getManagedContentForSite ('0DMXXXXXXXXXXXXXXX','MCLXXXXXXXXXXXXXXXXXXXXXXXXX',true);

//before contentBody field ApexWrapper is unwrapped
system.debug(res.contentBody);

//unwrap contentBody field in res
Map<String,Object> contentBody = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(res.contentBody);

//after contentBody field ApexWrapper is unwrapped, but image field still wrapped
system.debug(contentBody);

//before image field ApexWrapper is unwrapped
system.debug(contentBody.get('Image'));

//unwrap Image field in contentBody
Map<String,Object> Image = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(contentBody.get('Image'));

//after image field ApexWrapper is unwrapped
system.debug(Image);

//replace wrapped primary_image in contentBody with unwrapped version
contentBody.put('Image', Image);

//after contentBody field ApexWrapper is unwrapped, with image field also unwrapped
system.debug(contentBody);
```

### `getManagedContentForSite(siteId, contentKeyOrId, language, showAbsoluteUrl)`

Get a piece of published content in a specified language for an Experience Cloud site.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForSite(String siteId, String contentKeyOrId, String language, Boolean showAbsoluteUrl)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

### `getManagedContentForSite(siteId, contentKeyOrId, language, showAbsoluteUrl, referenceDepth, expandReferences, referencesAsList)`

Get a piece of published content in a specified language with references for an Experience Cloud site.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocument getManagedContentForSite(String siteId, String contentKeyOrId, String language, Boolean showAbsoluteUrl, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _contentKeyOrId_

  - : Type: String

    Content key or ID of the content. A content key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

- _showAbsoluteUrl_

  - : Type: Boolean

    For public channels only, specifies whether to return the absolute `unauthenticatedUrl` in the output class. The default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocument` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocument` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document.md)

### `getManagedContentsForChannel(channelId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)`

Get a collection of published contents for a channel.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocumentCollection getManagedContentsForChannel(String channelId, List<String> managedContentIds, List<String> contentKeys, String contentTypeFQN, String language, String publishStartDate, String publishEndDate, Boolean includeContentBody, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList, Integer pageParam, Integer pageSize, Boolean showAbsoluteUrl)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _managedContentIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 100 managed content IDs. Specify either managed content IDs or content keys.

- _contentKeys_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 50 content keys. Specify either managed content IDs or content keys.

- _contentTypeFQN_

  - : Type: String

    Fully qualified name of the managed content type.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the configured fallback language or the channel’s default language. If the content isn’t available in the fallback language and the channel’s default language, we return an error.

- _publishStartDate_

  - : Type: String

    ISO 8601 formatted publish start date.

- _publishEndDate_

  - : Type: String

    ISO 8601 formatted publish end date.

- _includeContentBody_

  - : Type: Boolean

    Specifies whether to return the content body (`true`) or the content summary (`false`). If unspecified, the default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

- _pageParam_

  - : Type: Integer

    Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

  - : Type: Integer

    Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25. If you specify `true` for _expandReferences_ or _includeContentBody_, the maximum page size you can specify is 25.

- _showAbsoluteUrl_

  - : Type: Boolean

    Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocumentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

#### Example

This example gets Event custom content type records and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentDeliveryDocumentCollection resCol =
    ConnectApi.ManagedContentDelivery.getManagedContentsForChannel('0apXXXXXXXXXXXXXXX', null, new List<String>{'MCLXXXXXXXXXXXXXXXXXXXXXXXXX'}, 'Event', null, null, null, true, 3, true, false, null, 25, true);

Map<String, Object> contentBodyMap = new Map<String,Object>();

for(ConnectApi.AbstractManagedContentDeliveryDocument res1 : resCol.contents)
{
	//cast the abstract object as the ManagedContentDeliveryDocument subclass that contains contentBody
	ConnectApi.ManagedContentDeliveryDocument res = (ConnectApi.ManagedContentDeliveryDocument)res1;

	//before contentBody field ApexWrapper is unwrapped
	system.debug(res.contentBody);

	//unwrap contentBody field in res
	Map<String,Object> contentBody = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(res.contentBody);

	//after contentBody field ApexWrapper is unwrapped, but image field still wrapped
	system.debug(contentBody);

	//before image field ApexWrapper is unwrapped
	system.debug(contentBody.get('Image'));

	//unwrap Image field in contentBody
	Map<String,Object> Image = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(contentBody.get('Image'));

	//after image field ApexWrapper is unwrapped
	system.debug(Image);

	//replace wrapped primary_image in contentBody with unwrapped version
	contentBody.put('Image', Image);

	//after contentBody field ApexWrapper is unwrapped, with image field also unwrapped
	system.debug(contentBody);

	//put unwrapped contentBody in map
	contentBodyMap.put(res.contentKey, contentBody);

}

//check unwrapped contentBody map
System.debug(contentBodyMap);

```

### `getManagedContentsForSite(siteId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)`

Get a collection of published contents for an Experience Cloud site.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocumentCollection getManagedContentsForSite(String siteId, List<String> managedContentIds, List<String> contentKeys, String contentTypeFQN, String language, String publishStartDate, String publishEndDate, Boolean includeContentBody, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList, Integer pageParam, Integer pageSize, Boolean showAbsoluteUrl)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _managedContentIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 100 managed content IDs. Specify either managed content IDs or content keys.

- _contentKeys_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 50 content keys. Specify either managed content IDs or content keys.

- _contentTypeFQN_

  - : Type: String

    Fully qualified name of the managed content type.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the configured fallback language or the channel’s default language. If the content isn’t available in the fallback language and the channel’s default language, we return an error.

- _publishStartDate_

  - : Type: String

    ISO 8601 formatted publish start date.

- _publishEndDate_

  - : Type: String

    ISO 8601 formatted publish end date.

- _includeContentBody_

  - : Type: Boolean

    Specifies whether to return the content body (`true`) or the content summary (`false`). If unspecified, the default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

- _pageParam_

  - : Type: Integer

    Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

  - : Type: Integer

    Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25. If you specify `true` for _expandReferences_ or _includeContentBody_, the maximum page size you can specify is 25.

- _showAbsoluteUrl_

  - : Type: Boolean

    Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocumentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

#### Example

This example gets custom content type Event records and uses the [`ConnectApi.ConnectUtilities.unwrapApexWrapper()`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-utilities.md) utility.



```apex
ConnectApi.ManagedContentDeliveryDocumentCollection resCol =
    ConnectApi.ManagedContentDelivery.getManagedContentsForSite('0DMXXXXXXXXXXXXXXX', null, new List<String>{'MCLXXXXXXXXXXXXXXXXXXXXXXXXX'}, 'Event', null, null, null, true, 3, true, false, null, 25, true);

Map<String, Object> contentBodyMap = new Map<String,Object>();

for(ConnectApi.AbstractManagedContentDeliveryDocument res1 : resCol.contents)
{
	//cast the abstract object as the ManagedContentDeliveryDocument subclass that contains contentBody
	ConnectApi.ManagedContentDeliveryDocument res = (ConnectApi.ManagedContentDeliveryDocument)res1;

	//before contentBody field ApexWrapper is unwrapped
	system.debug(res.contentBody);

	//unwrap contentBody field in res
	Map<String,Object> contentBody = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(res.contentBody);

	//after contentBody field ApexWrapper is unwrapped, but image field still wrapped
	system.debug(contentBody);

	//before image field ApexWrapper is unwrapped
	system.debug(contentBody.get('Image'));

	//unwrap Image field in contentBody
	Map<String,Object> Image = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(contentBody.get('Image'));

	//after image field ApexWrapper is unwrapped
	system.debug(Image);

	//replace wrapped primary_image in contentBody with unwrapped version
	contentBody.put('Image', Image);

	//after contentBody field ApexWrapper is unwrapped, with image field also unwrapped
	system.debug(contentBody);

	//put unwrapped contentBody in map
	contentBodyMap.put(res.contentKey, contentBody);

}

//check unwrapped contentBody map
System.debug(contentBodyMap);
```

### `getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType)`

Get a managed content rendition for a channel.

#### API Version

68.0

#### Available to Guest Users

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryRendition getManagedContentRenditionForChannel(String channelId, String contentKeyOrId, String renditionType)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _contentKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _renditionType_

  - : Type: String

    Type of rendition.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryRendition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-rendition.md)

### `getManagedContentRenditionForChannel(channelId, contentKeyOrId, renditionType, language)`

Get a managed content rendition in a specified language for a channel.

#### API Version

68.0

#### Available to Guest Users

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryRendition getManagedContentRenditionForChannel(String channelId, String contentKeyOrId, String renditionType, String language)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _contentKeyOrId_

  - : Type: String

    Collection key or ID of the collection. A collection key is a unique identifier such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _renditionType_

  - : Type: String

    Type of rendition.

- _language_

  - : Type: String

    Language locale for the managed content, for example, en_US. The requested language must be added to the channel, otherwise, you get a ConnectApi.NotFoundException. If the requested translation isn’t available, the language defaults to the channel or site’s default language. If the channel or site’s default language isn’t available, the language defaults to the primary language of the content space.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryRendition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-rendition.md)

## Retired ManagedContentDelivery Methods

These methods for `ManagedContentDelivery` are retired.

- **[getManagedContentChannel(channelId)](#getmanagedcontentchannelchannelid)**

  Get a managed content delivery channel.

- **[getManagedContentsForChannel(channelId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize)](#getmanagedcontentsforchannelchannelid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize)**

  Get a collection of published contents for a channel.

- **[getManagedContentsForSite(siteId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize)](#getmanagedcontentsforsitesiteid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize)**

  Get a collection of published contents for an Experience Cloud site.

### `getManagedContentChannel(channelId)`

Get a managed content delivery channel.

#### API Version

54.0–61.0

In version 62.0 and later, use [`getManagedContentDeliveryChannel(channelId)`](#getmanagedcontentdeliverychannelchannelid) to get a managed content delivery channel.

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannelDetail getManagedContentChannel(String channelId)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

#### Return Value

Type: [`ConnectApi.ManagedContentChannelDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel-detail.md)

### `getManagedContentsForChannel(channelId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize)`

Get a collection of published contents for a channel.

#### API Version

55.0—57.0

In version 58.0 and later, use [`getManagedContentsForChannel(channelId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)`](#getmanagedcontentsforchannelchannelid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize-showabsoluteurl).

#### Available to Guest Users

55.0—57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocumentCollection getManagedContentsForChannel(String channelId, List<String> managedContentIds, List<String> contentKeys, String contentTypeFQN, String language, String publishStartDate, String publishEndDate, Boolean includeContentBody, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList, Integer pageParam, Integer pageSize)`


#### Parameters

- _channelId_

  - : Type: String

    ID of the channel.

- _managedContentIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 100 managed content IDs. Specify either managed content IDs or content keys.

- _contentKeys_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 50 content keys. Specify either managed content IDs or content keys.

- _contentTypeFQN_

  - : Type: String

    Fully qualified name of the managed content type.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the configured fallback language or the channel’s default language. If the content isn’t available in the fallback language and the channel’s default language, we return an error.

- _publishStartDate_

  - : Type: String

    ISO 8601 formatted publish start date.

- _publishEndDate_

  - : Type: String

    ISO 8601 formatted publish end date.

- _includeContentBody_

  - : Type: Boolean

    Specifies whether to return the content body (`true`) or the content summary (`false`). If unspecified, the default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

- _pageParam_

  - : Type: Integer

    Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

  - : Type: Integer

    Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25. If you specify `true` for _expandReferences_ or _includeContentBody_, the maximum page size you can specify is 25.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocumentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)

### `getManagedContentsForSite(siteId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize)`

Get a collection of published contents for an Experience Cloud site.

#### API Version

55.0—57.0

In version 58.0 and later, use [`getManagedContentsForSite(siteId, managedContentIds, contentKeys, contentTypeFQN, language, publishStartDate, publishEndDate, includeContentBody, referenceDepth, expandReferences, referencesAsList, pageParam, pageSize, showAbsoluteUrl)`](#getmanagedcontentsforsitesiteid-managedcontentids-contentkeys-contenttypefqn-language-publishstartdate-publishenddate-includecontentbody-referencedepth-expandreferences-referencesaslist-pageparam-pagesize-showabsoluteurl).

#### Available to Guest Users

55.0—57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDeliveryDocumentCollection getManagedContentsForSite(String siteId, List<String> managedContentIds, List<String> contentKeys, String contentTypeFQN, String language, String publishStartDate, String publishEndDate, Boolean includeContentBody, Integer referenceDepth, Boolean expandReferences, Boolean referencesAsList, Integer pageParam, Integer pageSize)`


#### Parameters

- _siteId_

  - : Type: String

    ID for the Experience Cloud site.

- _managedContentIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 100 managed content IDs. Specify either managed content IDs or content keys.

- _contentKeys_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of up to 50 content keys. Specify either managed content IDs or content keys.

- _contentTypeFQN_

  - : Type: String

    Fully qualified name of the managed content type.

- _language_

  - : Type: String

    Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the configured fallback language or the channel’s default language. If the content isn’t available in the fallback language and the channel’s default language, we return an error.

- _publishStartDate_

  - : Type: String

    ISO 8601 formatted publish start date.

- _publishEndDate_

  - : Type: String

    ISO 8601 formatted publish end date.

- _includeContentBody_

  - : Type: Boolean

    Specifies whether to return the content body (`true`) or the content summary (`false`). If unspecified, the default value is `false`.

- _referenceDepth_

  - : Type: Integer

    An integer 0–3 specifying the depth of references. If you specify 0, the `references` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class is null. If unspecified, the default value is 0.

- _expandReferences_

  - : Type: Boolean

    Specifies whether to include details of references (`true`) or summaries of references (`false`) in the output class. If unspecified, the default value is `false`.

- _referencesAsList_

  - : Type: Boolean

    Specifies whether to return the references as a list in the `referencesList` property of the `ConnectApi.ManagedContentDeliveryDocumentCollection` output class (`true`). If you specify `false`, the references are returned as key value pairs in the `references` property. If unspecified, the default value is `false`.

- _pageParam_

  - : Type: Integer

    Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

  - : Type: Integer

    Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25. If you specify `true` for _expandReferences_ or _includeContentBody_, the maximum page size you can specify is 25.

#### Return Value

Type: [`ConnectApi.ManagedContentDeliveryDocumentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md)
