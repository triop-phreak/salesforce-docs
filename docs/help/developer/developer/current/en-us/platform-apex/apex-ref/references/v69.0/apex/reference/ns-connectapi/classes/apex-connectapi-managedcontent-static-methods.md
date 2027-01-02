---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaab6eee2717ec85606ab0f574bbd4528d979bebe7d54b28e9c313a7bd779ca6
title: ManagedContent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontent-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f64945aae6c30801d86f8536fb38a23130309c416fd39abf7869b47f1b30e8
products:
  - Salesforce Platform
---

# ManagedContent Class

Clone managed content. Create and get managed content. Create, delete, or update a digital asset management (DAM) provider instance. Bulk delete managed content. Delete and replace variants. Get channels. Get DAM providers. Get targets that managed content space folders can be shared with. Get and update targets that managed content space folders are shared with. Expose managed content as metadata. Publish and unpublish content.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ManagedContent Methods

These methods are for `ManagedContent`. All methods are static.

-   **[cloneManagedContentDocument(contentKeyOrId, ManagedContentCloneInputParam)](#clonemanagedcontentdocumentcontentkeyorid-managedcontentcloneinputparam)**  


    Clone a piece of managed content.

-   **[createManagedContent(ManagedContentInputParam)](#createmanagedcontentmanagedcontentinputparam)**  


    Create managed content.

-   **[createManagedContentProvider(providerInstanceInput)](#createmanagedcontentproviderproviderinstanceinput)**  


    Create a digital asset management (DAM) provider instance.

-   **[createManagedContentWithMedia(ManagedContentInputParam, contentData)](#createmanagedcontentwithmediamanagedcontentinputparam-contentdata)**  


    Create managed content with content data.

-   **[deleteContents(contentSpaceId, ManagedContentItemsDeleteInputParam)](#deletecontentscontentspaceid-managedcontentitemsdeleteinputparam)**  


    Asynchronously bulk delete managed content folders and items for a managed content space.

-   **[deleteManagedContentProviderInstance(providerInstanceId)](#deletemanagedcontentproviderinstanceproviderinstanceid)**  


    Delete a digital asset management (DAM) provider instance.

-   **[deleteManagedContentSpaceFolder(folderId)](#deletemanagedcontentspacefolderfolderid)**  


    Delete a managed content folder.

-   **[deleteManagedContentVariant(variantId)](#deletemanagedcontentvariantvariantid)**  


    Delete a managed content variant.

-   **[exposeContentsAsMetadata(input)](#exposecontentsasmetadatainput)**  


    Expose managed content as metadata so it can be accessed through Metadata API.

-   **[getAllContent(channelId, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate)](#getallcontentchannelid-pageparam-pagesize-language-managedcontenttype-includemetadata-startdate-enddate)**  


    Get all managed content versions for a channel.

-   **[getAllContent(channelId, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)](#getallcontentchannelid-pageparam-pagesize-language-managedcontenttype-includemetadata-startdate-enddate-showabsoluteurl)**  


    Get all managed content versions for a channel with absolute URLs.

-   **[getAllDeliveryChannels(pageParam, pageSize)](#getalldeliverychannelspageparam-pagesize)**  


    Get managed content delivery channels for the context user.

-   **[getAllManagedContent(communityId, pageParam, pageSize, language, managedContentType)](#getallmanagedcontentcommunityid-pageparam-pagesize-language-managedcontenttype)**  


    Get all managed content versions for an Experience Cloud site.

-   **[getAllManagedContent(communityId, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getallmanagedcontentcommunityid-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get all managed content versions for an Experience Cloud site with absolute URLs.

-   **[getContentByContentKeys(channelId, contentKeys, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)](#getcontentbycontentkeyschannelid-contentkeys-pageparam-pagesize-language-managedcontenttype-includemetadata-startdate-enddate-showabsoluteurl)**  


    Get managed content versions for a channel using a list of content keys.

-   **[getContentByIds(channelId, managedContentIds, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate)](#getcontentbyidschannelid-managedcontentids-pageparam-pagesize-language-managedcontenttype-includemetadata-startdate-enddate)**  


    Get managed content versions for a channel using a list of managed content IDs.

-   **[getContentByIds(channelId, managedContentIds, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)](#getcontentbyidschannelid-managedcontentids-pageparam-pagesize-language-managedcontenttype-includemetadata-startdate-enddate-showabsoluteurl)**  


    Get managed content versions for a channel with absolute URLs using a list of managed content IDs.

-   **[getContentJob(jobId)](#getcontentjobjobid)**  


    Get information about an import or export job.

-   **[getManagedContentByContentKeys(communityId, contentKeys, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getmanagedcontentbycontentkeyscommunityid-contentkeys-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get managed content versions for an Experience Cloud site using a list of content keys.

-   **[getManagedContentByIds(communityId, managedContentIds, pageParam, pageSize, language, managedContentType)](#getmanagedcontentbyidscommunityid-managedcontentids-pageparam-pagesize-language-managedcontenttype)**  


    Get managed content versions for an Experience Cloud site using a list of managed content IDs.

-   **[getManagedContentByIds(communityId, managedContentIds, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getmanagedcontentbyidscommunityid-managedcontentids-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get managed content versions for an Experience Cloud site with absolute URLs using a list of managed content IDs.

-   **[getManagedContentByTopics(communityId, topics, pageParam, pageSize, language, managedContentType)](#getmanagedcontentbytopicscommunityid-topics-pageparam-pagesize-language-managedcontenttype)**  


    Get managed content versions using a list of content topic names.

-   **[getManagedContentByTopics(communityId, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getmanagedcontentbytopicscommunityid-topics-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get managed content versions with absolute URLs using a list of content topic names.

-   **[getManagedContentByTopicsAndContentKeys(communityId, contentKeys, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getmanagedcontentbytopicsandcontentkeyscommunityid-contentkeys-topics-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get managed content versions using a list of content keys and content topic names.

-   **[getManagedContentByTopicsAndIds(communityId, managedContentIds, topics, pageParam, pageSize, language, managedContentType)](#getmanagedcontentbytopicsandidscommunityid-managedcontentids-topics-pageparam-pagesize-language-managedcontenttype)**  


    Get managed content versions using a list of managed content IDs and content topic names.

-   **[getManagedContentByTopicsAndIds(communityId, managedContentIds, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)](#getmanagedcontentbytopicsandidscommunityid-managedcontentids-topics-pageparam-pagesize-language-managedcontenttype-showabsoluteurl)**  


    Get managed content versions with absolute URLs using a list of managed content IDs and content topic names.

-   **[getManagedContentProviders()](#getmanagedcontentproviders)**  


    Get digital asset management (DAM) providers.

-   **[getManagedContentProvidersForSpace(contentSpaceId)](#getmanagedcontentprovidersforspacecontentspaceid)**  


    Get digital asset management (DAM) providers for a managed content space.

-   **[getManagedContentSingleItemContent(contentSpaceId, contentTypeFQN)](#getmanagedcontentsingleitemcontentcontentspaceid-contenttypefqn)**  


    Get a single managed content item for a managed content space.

-   **[getManagedContentSpaceFolderItemsV2(folderId, pageParam, pageSize, queryTerm, includePublishedOnly, itemType, contentTypes, contentTypeFilter, includeSharedWithSpaceFolder)](#getmanagedcontentspacefolderitemsv2folderid-pageparam-pagesize-queryterm-includepublishedonly-itemtype-contenttypes-contenttypefilter-includesharedwithspacefolder)**  


    Get folder items.

-   **[getMCSFolderShares(folderId)](#getmcsfoldersharesfolderid)**  


    Get targets that a managed content space folder is shared with.

-   **[getMCSFolderShareTargets(folderId)](#getmcsfoldersharetargetsfolderid)**  


    Get targets that a managed content space folder can be shared with.

-   **[patchManagedContentSpaceFolder(folderId, managedContentSpaceFolderInput)](#patchmanagedcontentspacefolderfolderid-managedcontentspacefolderinput)**  


    Update a managed content folder.

-   **[patchMCSFolderShares(folderId, mcsFolderShareCollectionUpdateInput)](#patchmcsfoldersharesfolderid-mcsfoldersharecollectionupdateinput)**  


    Update the targets that a managed content space folder is shared with.

-   **[postManagedContentSpaceFolder(managedContentSpaceFolderInput)](#postmanagedcontentspacefoldermanagedcontentspacefolderinput)**  


    Create a managed content space folder.

-   **[publish(publishInput)](#publishpublishinput)**  


    Publish content.

-   **[replaceManagedContentVariant(variantId, ManagedContentVariantInputParam)](#replacemanagedcontentvariantvariantid-managedcontentvariantinputparam)**  


    Replace a managed content variant.

-   **[replaceManagedContentVariantWithMedia(variantId, ManagedContentVariantInputParam, contentData)](#replacemanagedcontentvariantwithmediavariantid-managedcontentvariantinputparam-contentdata)**  


    Replace a managed content variant, including content data.

-   **[unpublish(unpublishInput)](#unpublishunpublishinput)**  


    Unpublish content.

-   **[updateManagedContentProviderInstance(providerInstanceId, providerInstanceInput)](#updatemanagedcontentproviderinstanceproviderinstanceid-providerinstanceinput)**  


    Update a digital asset management (DAM) provider instance.


### `cloneManagedContentDocument(contentKeyOrId, ManagedContentCloneInputParam)`

Clone a piece of managed content.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDocumentClone cloneManagedContentDocument(String contentKeyOrId, ConnectApi.ManagedContentDocumentCloneInput ManagedContentCloneInputParam)`



#### Parameters

- _contentKeyOrId_

    - : Type: String

      Content key or ID of the managed content to clone.

- _ManagedContentCloneInputParam_

    - : Type: [`ConnectApi.ManagedContentDocumentCloneInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-document-clone.md)

      `ConnectApi.ManagedContentDocumentCloneInput` class specifying the details for the cloned content.

#### Return Value

Type: [`ConnectApi.ManagedContentDocumentClone`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-document-clone.md)

### `createManagedContent(ManagedContentInputParam)`

Create managed content.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDocument createManagedContent(ConnectApi.ManagedContentDocumentInput ManagedContentInputParam)`



#### Parameters

- _ManagedContentInputParam_

    - : Type: [`ConnectApi.ManagedContentDocumentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content.md)

      A `ConnectApi.ManagedContentDocumentInput` input class with information to create managed content.

#### Return Value

Type: [`ConnectApi.ManagedContentDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-document.md)

### `createManagedContentProvider(providerInstanceInput)`

Create a digital asset management (DAM) provider instance.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentProviderInstance createManagedContentProvider(ConnectApi.ManagedContentProviderInstanceInput providerInstanceInput)`



#### Parameters

- _providerInstanceInput_

    - : Type: [`ConnectApi.ManagedContentProviderInstanceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-provider-instance.md)

      `ConnectApi.ManagedContentProviderInstanceInput` class with the required information to create an instance.

#### Return Value

Type: [`ConnectApi.ManagedContentProviderInstance`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-provider-instance.md)

### `createManagedContentWithMedia(ManagedContentInputParam, contentData)`

Create managed content with content data.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDocument createManagedContentWithMedia(ConnectApi.ManagedContentDocumentInput ManagedContentInputParam, ConnectApi.BinaryInput contentData)`



#### Parameters

- _ManagedContentInputParam_

    - : Type: [`ConnectApi.ManagedContentDocumentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content.md)

      A `ConnectApi.ManagedContentDocumentInput` input class with information to create managed content.

- _contentData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      A new binary file of the content data for the managed content.

#### Return Value

Type: [`ConnectApi.ManagedContentDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-document.md)

### `deleteContents(contentSpaceId, ManagedContentItemsDeleteInputParam)`

Asynchronously bulk delete managed content folders and items for a managed content space.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentItemsDeleteOutput deleteContents(String contentSpaceId, ConnectApi.ManagedContentItemsDeleteInput ManagedContentItemsDeleteInputParam)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

- _ManagedContentItemsDeleteInputParam_

    - : Type: [`ConnectApi.ManagedContentItemsDeleteInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-items-delete.md)

      `ConnectApi.ManagedContentItemsDeleteInput` class identifying which items to delete.

#### Return Value

Type: [`ConnectApi.ManagedContentItemsDeleteOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-items-delete-output.md)

### `deleteManagedContentProviderInstance(providerInstanceId)`

Delete a digital asset management (DAM) provider instance.

You can’t delete a DAM provider instance that’s in use. Delete managed content that’s associated with a DAM provider instance before deleting the instance.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static Void deleteManagedContentProviderInstance(String providerInstanceId)`



#### Parameters

- _providerInstanceId_

    - : Type: String

      ID of the provider instance to delete.

#### Return Value

Type: Void

### `deleteManagedContentSpaceFolder(folderId)`

Delete a managed content folder.

#### API Version

69.0

#### Requires Chatter

No

#### Signature

`public static Void deleteManagedContentSpaceFolder(String folderId)`


#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

#### Return Value

Type: Void

### `deleteManagedContentVariant(variantId)`

Delete a managed content variant.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static Void deleteManagedContentVariant(String variantId)`



#### Parameters

- _variantId_

    - : Type: String

      ID of the variant to delete.

#### Return Value

Type: Void

### `exposeContentsAsMetadata(input)`

Expose managed content as metadata so it can be accessed through Metadata API.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentMetadataCollection exposeContentsAsMetadata(ConnectApi.ManagedContentMetadataCollectionInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.ManagedContentMetadataCollectionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-metadata-collection.md)

      `ConnectApi.ManagedContentMetadataCollectionInput` class containing the identifiers for the managed content to expose as metadata.

#### Return Value

Type: [`ConnectApi.ManagedContentMetadataCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-metadata-collection.md)

### `getAllContent(channelId, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate)`

Get all managed content versions for a channel.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getAllContent(String channelId, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean includeMetadata, String startDate, String endDate)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the channel.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _includeMetadata_

    - : Type: Boolean

      Specifies whether to include metadata in the response (`true`) or not (`false`). The default value is `false`.

- _startDate_

    - : Type: String

      Publish start date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _endDate_

    - : Type: String

      Publish end date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getAllContent(channelId, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)`

Get all managed content versions for a channel with absolute URLs.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getAllContent(String channelId, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean includeMetadata, String startDate, String endDate, Boolean showAbsoluteUrl)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the channel.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _includeMetadata_

    - : Type: Boolean

      Specifies whether to include metadata in the response (`true`) or not (`false`). The default value is `false`.

- _startDate_

    - : Type: String

      Publish start date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _endDate_

    - : Type: String

      Publish end date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getAllDeliveryChannels(pageParam, pageSize)`

Get managed content delivery channels for the context user.

#### API Version

48.0–61.0

In version 62.0 and later, use [`getChannels(pageParam, pageSize)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentdelivery-static-methods.md#getchannelspageparam-pagesize) in the `ManagedContentDelivery` class to get all delivery channels.

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannelCollection getAllDeliveryChannels(Integer pageParam, Integer pageSize)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ManagedContentChannelCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel-collection.md)

### `getAllManagedContent(communityId, pageParam, pageSize, language, managedContentType)`

Get all managed content versions for an Experience Cloud site.

#### API Version

47.0

#### Available to Guest Users

47.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getAllManagedContent(String communityId, Integer pageParam, Integer pageSize, String language, String managedContentType)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getAllManagedContent(communityId, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get all managed content versions for an Experience Cloud site with absolute URLs.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getAllManagedContent(String communityId, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getContentByContentKeys(channelId, contentKeys, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)`

Get managed content versions for a channel using a list of content keys.

#### API Version

51.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getContentByContentKeys(String channelId, List<String> contentKeys, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean includeMetadata, String startDate, String endDate, Boolean showAbsoluteUrl)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the channel.

- _contentKeys_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 50 content keys for the managed content. A content key is a universally unique identifier (UUID) such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _includeMetadata_

    - : Type: Boolean

      Specifies whether to include metadata in the response (`true`) or not (`false`). The default value is `false`.

- _startDate_

    - : Type: String

      Publish start date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _endDate_

    - : Type: String

      Publish end date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getContentByIds(channelId, managedContentIds, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate)`

Get managed content versions for a channel using a list of managed content IDs.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getContentByIds(String channelId, List<String> managedContentIds, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean includeMetadata, String startDate, String endDate)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the channel.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _includeMetadata_

    - : Type: Boolean

      Specifies whether to include metadata in the response (`true`) or not (`false`). The default value is `false`.

- _startDate_

    - : Type: String

      Publish start date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _endDate_

    - : Type: String

      Publish end date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getContentByIds(channelId, managedContentIds, pageParam, pageSize, language, managedContentType, includeMetadata, startDate, endDate, showAbsoluteUrl)`

Get managed content versions for a channel with absolute URLs using a list of managed content IDs.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getContentByIds(String channelId, List<String> managedContentIds, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean includeMetadata, String startDate, String endDate, Boolean showAbsoluteUrl)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the channel.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _includeMetadata_

    - : Type: Boolean

      Specifies whether to include metadata in the response (`true`) or not (`false`). The default value is `false`.

- _startDate_

    - : Type: String

      Publish start date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _endDate_

    - : Type: String

      Publish end date in ISO 8601 format, for example, 2011-02-25T18:24:31.000Z.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getContentJob(jobId)`

Get information about an import or export job.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentJob getContentJob(String jobId)`



#### Parameters

- _jobId_

    - : Type: String

      ID of the job.

#### Return Value

Type: [`ConnectApi.ManagedContentJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-job.md)

### `getManagedContentByContentKeys(communityId, contentKeys, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get managed content versions for an Experience Cloud site using a list of content keys.

#### API Version

51.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByContentKeys(String communityId, List<String> contentKeys, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _contentKeys_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 50 content keys for the managed content. A content key is a universally unique identifier (UUID) such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByIds(communityId, managedContentIds, pageParam, pageSize, language, managedContentType)`

Get managed content versions for an Experience Cloud site using a list of managed content IDs.

#### API Version

47.0

#### Available to Guest Users

47.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByIds(String communityId, List<String> managedContentIds, Integer pageParam, Integer pageSize, String language, String managedContentType)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByIds(communityId, managedContentIds, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get managed content versions for an Experience Cloud site with absolute URLs using a list of managed content IDs.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByIds(String communityId, List<String> managedContentIds, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByTopics(communityId, topics, pageParam, pageSize, language, managedContentType)`

Get managed content versions using a list of content topic names.

#### API Version

47.0

#### Available to Guest Users

47.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByTopics(String communityId, List<String> topics, Integer pageParam, Integer pageSize, String language, String managedContentType)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _topics_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of up to 15 content topic names.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByTopics(communityId, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get managed content versions with absolute URLs using a list of content topic names.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByTopics(String communityId, List<String> topics, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _topics_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of up to 15 content topic names.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByTopicsAndContentKeys(communityId, contentKeys, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get managed content versions using a list of content keys and content topic names.

#### API Version

51.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByTopicsAndContentKeys(String communityId, List<String> contentKeys, List<String> topics, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _contentKeys_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 50 content keys for the managed content. A content key is a universally unique identifier (UUID) such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.

- _topics_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of up to 15 content topic names.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByTopicsAndIds(communityId, managedContentIds, topics, pageParam, pageSize, language, managedContentType)`

Get managed content versions using a list of managed content IDs and content topic names.

#### API Version

47.0

#### Available to Guest Users

47.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByTopicsAndIds(String communityId, List<String> managedContentIds, List<String> topics, Integer pageParam, Integer pageSize, String language, String managedContentType)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _topics_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of up to 15 content topic names.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentByTopicsAndIds(communityId, managedContentIds, topics, pageParam, pageSize, language, managedContentType, showAbsoluteUrl)`

Get managed content versions with absolute URLs using a list of managed content IDs and content topic names.

#### API Version

50.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVersionCollection getManagedContentByTopicsAndIds(String communityId, List<String> managedContentIds, List<String> topics, Integer pageParam, Integer pageSize, String language, String managedContentType, Boolean showAbsoluteUrl)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _managedContentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of managed content IDs. HTTP/2 clients support up to 200 IDs. HTTP/1.1 clients don’t.

- _topics_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of up to 15 content topic names.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the managed content, for example, `en_US`. If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.

- _managedContentType_

    - : Type: String

      Developer name of the content type, such as `cms_document` or `cms_image`.

- _showAbsoluteUrl_

    - : Type: Boolean

      Specifies whether to show absolute URLs in the output class (`true`) or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-version-collection.md)

### `getManagedContentProviders()`

Get digital asset management (DAM) providers.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentProviderCollection getManagedContentProviders()`



#### Return Value

Type: [`ConnectApi.ManagedContentProviderCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-provider-collection.md)

### `getManagedContentProvidersForSpace(contentSpaceId)`

Get digital asset management (DAM) providers for a managed content space.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentProviderCollection getManagedContentProvidersForSpace(String contentSpaceId)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

#### Return Value

Type: [`ConnectApi.ManagedContentProviderCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-provider-collection.md)

### `getManagedContentSingleItemContent(contentSpaceId, contentTypeFQN)`

Get a single managed content item for a managed content space.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentDocument getManagedContentSingleItemContent(String contentSpaceId, String contentTypeFQN)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

- _contentTypeFQN_

    - : Type: String

      Fully qualified name of the managed content.

#### Return Value

Type: [`ConnectApi.ManagedContentDocument`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-document.md)

### `getManagedContentSpaceFolderItemsV2(folderId, pageParam, pageSize, queryTerm, includePublishedOnly, itemType, contentTypes, contentTypeFilter, includeSharedWithSpaceFolder)`

Get folder items.

#### API Version

69.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceFolderItemCollectionV2 getManagedContentSpaceFolderItemsV2(String folderId, Integer pageParam, Integer pageSize, String queryTerm, Boolean includePublishedOnly, ConnectApi.MCSFolderItemsFilter itemType, List<String> contentTypes, ConnectApi.MCSFolderItemsContentTypesFilter contentTypeFilter, Boolean includeSharedWithSpaceFolder)`


#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you specify `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you specify `null`, the default size is 25.

- _queryTerm_

    - : Type: String

      Search query string. Searches first level on the folder and on item names.

- _includePublishedOnly_

    - : Type: Boolean

      Specifies whether to include only published content (`true`) or not (`false`). If `true`, folders are also returned.

- _itemType_

    - : Type: [`ConnectApi.MCSFolderItemsFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimcsfolderitemsfilter)

      Filter for folder items. Values are:

      - `Content`
      - `Folders`

      

- _contentTypes_

    - : Type: List\<String>

      Comma-separated list of content types.

- _contentTypeFilter_

    - : Type: [`ConnectApi.MCSFolderItemsContentTypesFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimcsfolderitemscontenttypesfilter)

      Filter to include or exclude the content type. Values are:

      - `In`
      - `Include`
      - `NotIn`

      

- _includeSharedWithSpaceFolder_

    - : Type: Boolean

      Specifies whether to include the shared-with-space folder in the root folder (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceFolderItemCollectionV2`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-folder-item-collection-v2.md)

### `getMCSFolderShares(folderId)`

Get targets that a managed content space folder is shared with.

To get the targets that a managed content space folder can be shared with, use [`getMCSFolderShareTargets(folderId)`](#getmcsfoldersharetargetsfolderid).

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MCSFolderShareCollection getMCSFolderShares(String folderId)`



#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

#### Return Value

Type: [`ConnectApi.MCSFolderShareCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-m-c-s-folder-share-collection.md)

### `getMCSFolderShareTargets(folderId)`

Get targets that a managed content space folder can be shared with.

To get the targets that a managed content space folder is shared with, use [`getMCSFolderShares(folderId)`](#getmcsfoldersharesfolderid).

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MCSFolderShareTargetCollection getMCSFolderShareTargets(String folderId)`



#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

#### Return Value

Type: [`ConnectApi.MCSFolderShareTargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-m-c-s-folder-share-target-collection.md)

### `patchManagedContentSpaceFolder(folderId, managedContentSpaceFolderInput)`

Update a managed content folder.

#### API Version

69.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceFolderDetail patchManagedContentSpaceFolder(String folderId, ConnectApi.ManagedContentSpaceFolderInput managedContentSpaceFolderInput)`


#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

- _managedContentSpaceFolderInput_

    - : Type: [`ConnectApi.ManagedContentSpaceFolderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-space-folder-input-re.md)

      A `ConnectApi.ManagedContentSpaceFolderInput` class.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-folder-detail.md)

### `patchMCSFolderShares(folderId, mcsFolderShareCollectionUpdateInput)`

Update the targets that a managed content space folder is shared with.

Workspaces are the only supported sharing targets. To get the targets that a managed content space folder is shared with, use [`getMCSFolderShares(folderId)`](#getmcsfoldersharesfolderid). To get the targets that a managed content space folder can be shared with, use [`getMCSFolderShareTargets(folderId)`](#getmcsfoldersharetargetsfolderid).

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MCSFolderShareCollection patchMCSFolderShares(String folderId, ConnectApi.MCSFolderShareCollectionUpdateInput mcsFolderShareCollectionUpdateInput)`



#### Parameters

- _folderId_

    - : Type: String

      ID of the folder.

- _mcsFolderShareCollectionUpdateInput_

    - : Type: [`ConnectApi.MCSFolderShareCollectionUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-m-c-s-folder-share-collection-update.md)

      `ConnectApi.MCSFolderShareCollectionUpdateInput` input class with the targets to share and unshare.

#### Return Value

Type: [`ConnectApi.MCSFolderShareCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-m-c-s-folder-share-collection.md)

### `postManagedContentSpaceFolder(managedContentSpaceFolderInput)`

Create a managed content space folder.

#### API Version

69.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceFolderDetail postManagedContentSpaceFolder(ConnectApi.ManagedContentSpaceFolderInput managedContentSpaceFolderInput)`


#### Parameters

- _managedContentSpaceFolderInput_

    - : Type: [`ConnectApi.ManagedContentSpaceFolderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-space-folder-input-re.md)

      A `ConnectApi.ManagedContentSpaceFolderInput` class.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-folder-detail.md)

### `publish(publishInput)`

Publish content.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentPublishOutput publish(ConnectApi.ManagedContentPublishInput publishInput)`



#### Parameters

- _publishInput_

    - : Type: [`ConnectApi.ManagedContentPublishInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-publish.md)

      A `ConnectApi.ManagedContentPublishInput` request body specifying the content to publish.

#### Return Value

Type: [`ConnectApi.ManagedContentPublishOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-publish-output.md)

### `replaceManagedContentVariant(variantId, ManagedContentVariantInputParam)`

Replace a managed content variant.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVariant replaceManagedContentVariant(String variantId, ConnectApi.ManagedContentVariantUpdateInput ManagedContentVariantInputParam)`



#### Parameters

- _variantId_

    - : Type: String

      ID of the managed content variant to replace.

- _ManagedContentVariantInputParam_

    - : Type: [`ConnectApi.ManagedContentVariantUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-variant-update.md)

      A `ConnectApi.ManagedContentVariantUpdateInput` input class with information about the managed content variant that is replacing the existing variant.

#### Return Value

Type: [`ConnectApi.ManagedContentVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-variant.md)

### `replaceManagedContentVariantWithMedia(variantId, ManagedContentVariantInputParam, contentData)`

Replace a managed content variant, including content data.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentVariant replaceManagedContentVariantWithMedia(String variantId, ConnectApi.ManagedContentVariantUpdateInput ManagedContentVariantInputParam, ConnectApi.BinaryInput contentData)`



#### Parameters

- _variantId_

    - : Type: String

      ID of the managed content variant to replace.

- _ManagedContentVariantInputParam_

    - : Type: [`ConnectApi.ManagedContentVariantUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-variant-update.md)

      A `ConnectApi.ManagedContentVariantUpdateInput` input class with information about the managed content variant that is replacing the existing variant.

- _contentData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      A new binary file to replace the content data of the managed content variant.

#### Return Value

Type: [`ConnectApi.ManagedContentVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-variant.md)

### `unpublish(unpublishInput)`

Unpublish content.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentUnpublishOutput unpublish(ConnectApi.ManagedContentUnpublishInput unpublishInput)`



#### Parameters

- _unpublishInput_

    - : Type: [`ConnectApi.ManagedContentUnpublishInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-unpublish.md)

      A `ConnectApi,ManagedContentUnpublishInput` request body specifying the content to unpublish.

#### Return Value

Type: [`ConnectApi.ManagedContentUnpublishOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-unpublish-output.md)

### `updateManagedContentProviderInstance(providerInstanceId, providerInstanceInput)`

Update a digital asset management (DAM) provider instance.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentProviderInstance updateManagedContentProviderInstance(String providerInstanceId, ConnectApi.ManagedContentProviderInput providerInstanceInput)`



#### Parameters

- _providerInstanceId_

    - : Type: String

      ID of the provider instance to update.

- _providerInstanceInput_

    - : Type: [`ConnectApi.ManagedContentProviderInstanceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-provider-instance.md)

      `ConnectApi.ManagedContentProviderInstanceInput` class with the required information to update an instance.

#### Return Value

Type: [`ConnectApi.ManagedContentProviderInstance`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-provider-instance.md)

## Retired ManagedContent Methods

These methods for `ManagedContent` are retired.

-   **[getAllDeliveryChannels(pageParam, pageSize)](#getalldeliverychannelspageparam-pagesize)**  


    Get managed content delivery channels for the context user.

-   **[getManagedContentSpace(contentSpaceId)](#getmanagedcontentspacecontentspaceid)**  


    Get a managed content space.


### `getAllDeliveryChannels(pageParam, pageSize)`

Get managed content delivery channels for the context user.

#### API Version

48.0–61.0

In version 62.0 and later, use [`getChannels(pageParam, pageSize)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentdelivery-static-methods.md#getchannelspageparam-pagesize) in the `ManagedContentDelivery` class to get all delivery channels.

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannelCollection getAllDeliveryChannels(Integer pageParam, Integer pageSize)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ManagedContentChannelCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel-collection.md)

### `getManagedContentSpace(contentSpaceId)`

Get a managed content space.

#### API Version

55.0–63.0

In version 64.0 and later, use [getManagedContentSpace(contentSpaceId)](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentspaces-static-methods.md#getmanagedcontentspacecontentspaceid) in the `ManagedContentSpaces` class to get a managed content space.

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpace getManagedContentSpace(String contentSpaceId)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

#### Return Value

Type: [`ConnectApi.ManagedContentSpace`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space.md)

