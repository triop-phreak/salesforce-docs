---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0bd27ba0be6539f35794e9e05767839bb95057bc8f218eb0d0dea9236f9641e
title: Content - Folder Items (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-folder-items.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-folder-items
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0b6152a15c0a3afaeec219131e620f824c6dce166fbd13ce7e0030ef35d74e4
products:
  - Marketing Cloud Next
---
Content - Folder Items (Connect API)

# Content - Folder Items (Connect API)

List the subfolders and content in a folder in your Marketing Cloud Next content workspace by using Connect API.

This table lists the folder item-related use case that Connect API supports.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| List folder items | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-folder-items?meta=listFolderItems) | /services/data/{apiVersion}/connect/cms/folders/{folderId}/folder-items |

For more information, see [Manage Content Folders in Marketing Cloud Next](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.html).

**Version:** 68.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Security

*   `OAuth2` (oauth2)
    *   OAuth flow authorizationCode (authorizationUrl: https://{subdomain}.my.salesforce.com/services/oauth2/authorize, tokenUrl: https://{subdomain}.my.salesforce.com/services/oauth2/token)
    *   Scope cms\_folders:read: Read folders and folder items

## Tags

### Folder Items

Operations for listing subfolders and content in a CMS content space folder.

## Operations

### GET List folder items.

`GET /services/data/{apiVersion}/connect/cms/folders/{folderId}/folder-items`

Operation ID: `listFolderItems`. Tags: Folder Items. Security: OAuth2 (cms\_folders:read).

List the subfolders and content within a folder. This resource supports only enhanced (V2) content spaces.

#### Parameters

*   `apiVersion` (path, string, required) The Salesforce API version.
*   `folderId` (path, string, required) The 18-character ID of the folder.
*   `page` (query, integer) The page number of results. The first page is page `0`.  
    Default: `0`. Minimum: 0.
*   `pageSize` (query, integer) The maximum number of items to return per page of results. If you specify `0`, the API returns the default number of results.  
    Default: `25`. Minimum: 0.
*   `queryTerm` (query, string) A string to match against item titles. Case-insensitive.
*   `includePublishedOnly` (query, boolean) If `true`, the response includes only published content items. If `false`, the response includes all items regardless of whether they're published.  
    Default: `false`.
*   `itemType` (query, FolderItemTypeFilter)
*   `contentTypes` (query, array of string, style: form, explode: false) The content type developer names or fully qualified names to include or exclude. Separate multiple values with commas. If the array includes unrecognized content types, the API returns a `400` response.
*   `contentTypeFilter` (query, ContentTypesFilter)
*   `includeSharedWithSpaceFolder` (query, boolean) Indicates whether to include the Shared with Space folder when the specified folder is the space root folder.  
    Default: `true`.

#### Responses

*   **200** The requested page of folder items.
    
    Media type: `application/json`. Schema: `ManagedContentSpaceFolderItemCollectionV2Representation`.
    
    _Example: mixedFoldersAndContent_ A subfolder followed by a published content item.
    
    ```
    {
      "folderId": "9PuSB000002yr570AA",
      "parentFolderId": "9PuSB000002aY6r0AE",
      "folderItems": [
        {
          "managedContentOrFolderId": "9PuSB000002yrAB0A2",
          "isFolder": true,
          "title": "Sub Folder",
          "createdBy": "005SB00000eaki1YAA",
          "createdDate": "2026-07-30T15:04:32.000Z",
          "lastModifiedBy": "005SB00000eaki1YAA",
          "lastModifiedByName": "D'Angelo Cunningham",
          "lastModifiedDate": "2026-07-30T15:04:32.000Z",
          "folderSummary": {
            "folderType": "Standard",
            "isShared": false
          }
        },
        {
          "managedContentOrFolderId": "20ZSB0000004CogOAE",
          "isFolder": false,
          "title": "Q3 Announcement",
          "createdBy": "005SB00000eaki1YAA",
          "createdDate": "2026-07-30T15:05:10.000Z",
          "lastModifiedBy": "005SB00000eaki1YAA",
          "lastModifiedByName": "D'Angelo Cunningham",
          "lastModifiedDate": "2026-07-30T15:05:10.000Z",
          "contentSummary": {
            "contentKey": "news:00000000000000AAAA",
            "contentType": {
              "developerName": "news",
              "label": "News",
              "namespace": "sfdc_cms__"
            },
            "status": "Published",
            "language": {
              "locale": "en_US",
              "displayLabel": "English (United States)"
            },
            "isPublished": true,
            "managedContentVariantId": "20aSB0000004D2fYAE",
            "mimeType": ""
          }
        }
      ]
    }
    ```
    
*   **400**
    
    The folder contents can't be retrieved because the request is invalid. The API returns this response in these situations:
    
    *   When the folder ID has the wrong entity type.
    *   When the pagination value in the request is invalid.
    *   When a content type specified in the request isn't recognized.
    *   When the request specifies `contentTypeFilter` but doesn't include `contentTypes`.
    *   When the folder belongs to a non-enhanced content space.
    *   When you don't have the permissions required to view the contents of the folder.
    
    Folder access errors return `400`, not `403`.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Page Size is a Negative Number_ The page size can't be negative.
    
    ```
    [
      {
        "errorCode": "ILLEGAL_QUERY_PARAMETER_VALUE",
        "message": "Invalid page size"
      }
    ]
    ```
    
    _Example: Page Number is Negative_ The page number can't be negative.
    
    ```
    [
      {
        "errorCode": "ILLEGAL_QUERY_PARAMETER_VALUE",
        "message": "Invalid page number"
      }
    ]
    ```
    
    _Example: Content Types Not Provided_ contentTypeFilter requires contentTypes.
    
    ```
    [
      {
        "errorCode": "INVALID_API_INPUT",
        "message": "Queries that include the contentTypeFilter parameter must also specify the contentTypes parameter."
      }
    ]
    ```
    
    _Example: Invalid Content Type_ The content type isn't recognized.
    
    ```
    [
      {
        "errorCode": "ILLEGAL_QUERY_PARAMETER_VALUE",
        "message": "Invalid Content Type : CONTENT_TYPE"
      }
    ]
    ```
    
    _Example: Invalid Content Space Version_ The folder doesn't belong to a V2 space.
    
    ```
    [
      {
        "errorCode": "INVALID_API_INPUT",
        "message": "FolderId does not belong to a V2 space."
      }
    ]
    ```
    
    _Example: Insufficient Folder Access_ You don't have read access to the folder.
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS",
        "message": "You do not have the level of access necessary to perform the operation you requested. Please contact the owner of the record or your administrator if access is necessary."
      }
    ]
    ```
    
*   **401** The request requires valid authentication credentials.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **403** The request is forbidden because the CMS JSON Store Authoring permission is disabled for the org. Verify that the required org-level access is enabled.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Feature Not Enabled_ Required access isn't enabled.
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS_OR_READONLY",
        "message": "This feature is not currently enabled for this user."
      }
    ]
    ```
    
*   **404** The folder wasn't found, or the CmsFolderItemsEndpoint gate is disabled for the org.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Resource Not Found_ The requested resource wasn't found.
    
    ```
    [
      {
        "errorCode": "NOT_FOUND",
        "message": "The requested resource does not exist"
      }
    ]
    ```
    
*   **500** An internal server error occurred while the API processed the request.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Internal Server Error_ An unexpected error occurred.
    
    ```
    [
      {
        "errorCode": "INTERNAL_SERVER_ERROR",
        "message": "An unexpected error occurred while processing the request"
      }
    ]
    ```
    
*   **503** The service is temporarily unavailable. Try the request again later.
    
    Media type: `application/json`. Schema: `ErrorList`.
    
    _Example: Service Unavailable_ The service is temporarily unavailable.
    
    ```
    [
      {
        "errorCode": "SERVICE_UNAVAILABLE",
        "message": "The service is temporarily unavailable. Please try again later"
      }
    ]
    ```
    

## Schemas

### FolderItemTypeFilter

Indicates whether to include folders or content in the response. When omitted, the response includes both folders and content.

Type: `string`.

Allowed values: `Folders`, `Content`.

### ContentTypesFilter

Indicates whether `contentTypes` is an inclusion (`In`) or exclusion (`NotIn`) list. If your request includes this property, it must also include `contentTypes`.

Type: `string`.

Allowed values: `In`, `NotIn`.

### ManagedContentSpaceFolderItemCollectionV2Representation

A page of items in a folder.

*   `folderId` (_string_, required) The 18-character ID of the queried folder.
*   `parentFolderId` (_string_, nullable) The parent folder ID, or `null` when the queried folder is a root folder.
*   `folderItems` (_array of ManagedContentSpaceFolderItemV2Representation_, required) The subfolders and content within the specified folder. The array lists folders first, and then content.

### ErrorList

Error responses are JSON arrays of error objects, not individual error objects.

Array of `Error`.

### ManagedContentSpaceFolderItemV2Representation

A folder item. The response includes either `folderSummary` for folders or `contentSummary` for content.

*   `managedContentOrFolderId` (_string_, required) The ManagedContent ID or ManagedContentSpaceFolder ID of the item.
*   `isFolder` (_boolean_) Indicates whether the item is a folder.
*   `title` (_string_) The ManagedContentVariant title or folder name.
*   `createdBy` (_string_) The ID of the user who created the item.
*   `createdDate` (_string (date-time)_) The date and time when the item was created.
*   `lastModifiedBy` (_string_) The ID of the user who last modified the item.
*   `lastModifiedByName` (_string_) The display name of the user who last modified the item.
*   `lastModifiedDate` (_string (date-time)_) The date and time when the item was last modified.
*   `folderSummary` (_object_) The folder-specific details. Present only when `isFolder` is `true`.
    
    Includes all fields of `ManagedContentSpaceFolderItemFolderSummaryV2Representation`.
    
*   `contentSummary` (_object_) The content-specific details. Present only when `isFolder` is `false`.
    
    Includes all fields of `ManagedContentSpaceFolderItemContentSummaryV2Representation`.
    

### Error

*   `errorCode` (_string_) The error code.
*   `message` (_string_) A description of the error.

### ManagedContentSpaceFolderItemFolderSummaryV2Representation

*   `folderType` (_string_) The folder type.  
    Allowed values: `Standard`, `SharedWithSpace`, `System`.
*   `hasChildFolders` (_boolean_) Indicates whether the folder has child folders. Present only when `itemType=Folders`.
*   `isShared` (_boolean_) Indicates whether the folder is the Shared with Space folder.

### ManagedContentSpaceFolderItemContentSummaryV2Representation

*   `contentKey` (_string_) The content key.
*   `contentType` (_ManagedContentTypePublicSummaryRepresentation_)
*   `status` (_string_) The content variant status.  
    Allowed values: `Draft`, `Published`, `Revised`.
*   `language` (_ManagedContentLanguageSummaryRepresentation_)
*   `isPublished` (_boolean_) Indicates whether the content item is published.
*   `managedContentVariantId` (_string_) The ID of the managed content variant.
*   `mimeType` (_string_) The MIME type. Defaults to an empty string when the item has no MIME type.

### ManagedContentTypePublicSummaryRepresentation

The content type parsed from its fully qualified name.

*   `developerName` (_string_) The content type developer name.
*   `label` (_string_) The localized content type label.
*   `namespace` (_string_) The namespace, including the trailing `__` delimiter.

### ManagedContentLanguageSummaryRepresentation

*   `locale` (_string_) The locale.
*   `displayLabel` (_string_) The language display label.