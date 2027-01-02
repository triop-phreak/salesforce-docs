---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 876d35158927114f7a16bf2a964d1987a124be933703e8e7afafdc56097bd592
title: Manage Content Folders in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-folders.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bb86a2ac0fd35ff5433c58eddcc3a2521710cd4afabdfa52c73fe7c201f53e3
products:
  - Marketing Cloud Next
---
# Manage Content Folders in Marketing Cloud Next

To organize content in a Marketing Cloud Next content workspace, use the `folders` endpoints in Connect API. Create folders under a parent folder, retrieve folder details, rename standard folders, and delete empty folders.

## Create a Folder

To create a folder, issue a POST request to the `/services/data/{apiVersion}/connect/cms/folders` endpoint.

In the request body, include the properties in this table.

| Property         | Data Type | Description                                                                                                                                                                                               |
| ---------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`           | string    | Required. The folder name. Names must start with a letter. They can't contain leading or trailing white space, and can't contain `--`, `__`, `.`, `\`, `/`, or `:`. The maximum length is 255 characters. |
| `parentFolderId` | string    | Required. The ID of the parent folder where you create the folder.                                                                                                                                        |

This sample request creates a folder under an existing parent folder.

```json
POST /services/data/{apiVersion}/connect/cms/folders HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "name": "Q4 Promotional Emails",
  "parentFolderId": "9PuSB000002KUDo0AO"
}
```

For a successful request, the response includes the new folder, its parent hierarchy, and other metadata.

```json
{
  "createdBy": "005SB00000eaki1YAA",
  "createdDate": "2026-07-30T15:04:32.000Z",
  "folderHierarchy": [
    {
      "folderType": "System",
      "id": "9PuSB000002aY6r0AE",
      "name": "Messaging Workspace_marketing",
      "parentFolderId": null
    }
  ],
  "folderType": "Standard",
  "id": "9PuSB000002yr570AA",
  "isShared": false,
  "lastModifiedBy": "005SB00000eaki1YAA",
  "lastModifiedDate": "2026-07-30T15:04:32.000Z",
  "name": "Q4 Promotional Emails",
  "parentFolderId": "9PuSB000002aY6r0AE"
}
```

## Retrieve a Folder

To retrieve a folder, issue a GET request to the `/services/data/{apiVersion}/connect/cms/folders/{folderId}` endpoint. Replace `{folderId}` with the 18-character ID of the folder.

```json
GET /services/data/{apiVersion}/connect/cms/folders/9PuSB000002yr570AA HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

The response includes the folder details and the chain of folders from the root folder to the requested folder.

```json
{
  "createdBy": "005SB00000eaki1YAA",
  "createdDate": "2026-07-30T15:04:32.000Z",
  "folderHierarchy": [
    {
      "folderType": "System",
      "id": "9PuSB000002aY6r0AE",
      "name": "Messaging Workspace_marketing",
      "parentFolderId": null
    }
  ],
  "folderType": "Standard",
  "id": "9PuSB000002yr570AA",
  "isShared": false,
  "lastModifiedBy": "005SB00000eaki1YAA",
  "lastModifiedDate": "2026-07-30T15:04:32.000Z",
  "name": "Q4 Promotional Emails",
  "parentFolderId": "9PuSB000002aY6r0AE"
}
```

## View Folder Contents

To view the subfolders and content in a folder, issue a GET request to the `/services/data/{apiVersion}/connect/cms/folders/{folderId}/folder-items` endpoint. Replace `{folderId}` with the 18-character ID of the folder. This endpoint supports only enhanced (V2) content spaces.

```json
GET /services/data/{apiVersion}/connect/cms/folders/9PuSB000002yr570AA/folder-items?page=0&pageSize=25 HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

Use the optional query parameters to control the results.

| Query Parameter                | Type    | Description                                                                                                                                                        |
| ------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `contentTypes`                 | string  | A comma-separated list of developer names or fully qualified names of content items to include or exclude. Use with `contentTypeFilter`.                           |
| `contentTypeFilter`            | string  | Specifies whether `contentTypes` is an inclusion list (`In`) or exclusion list (`NotIn`). If you specify this parameter, your request must include `contentTypes`. |
| `includePublishedOnly`         | boolean | When `true`, returns only published content items. The default value is `false`.                                                                                   |
| `includeSharedWithSpaceFolder` | boolean | When the requested folder is a space root folder, specifies whether to include the Shared with Space folder. The default is `true`.                                |
| `itemType`                     | string  | Returns only `Folders` or only `Content`. When omitted, the response includes both.                                                                                |
| `page`                         | int     | The page number of results. The first page is `0`.                                                                                                                 |
| `pageSize`                     | int     | The maximum number of items to return per page. The default is `25`.                                                                                               |
| `queryTerm`                    | string  | A case-insensitive string to match against item titles.                                                                                                            |

If the folder contains subfolders, the response lists them first, followed by content items. Each item includes a `folderSummary` object when the value of the `isFolder` property is `true`, or a `contentSummary` object when `isFolder` is `false`.

```json
{
  "folderId": "9PuSB000002yr570AA",
  "parentFolderId": "9PuSB000002aY6r0AE",
  "folderItems": [
    {
      "managedContentOrFolderId": "9PuSB000002yrAB0A2",
      "isFolder": true,
      "title": "Sub Folder",
      "folderSummary": {
        "folderType": "Standard",
        "isShared": false
      }
    },
    {
      "managedContentOrFolderId": "20ZSB0000004CogOAE",
      "isFolder": false,
      "title": "Q3 Announcement",
      "contentSummary": {
        "contentKey": "news:00000000000000AAAA",
        "contentType": {
          "developerName": "news",
          "label": "News",
          "namespace": "sfdc_cms__"
        },
        "status": "Published",
        "isPublished": true,
        "managedContentVariantId": "20aSB0000004D2fYAE"
      }
    }
  ]
}
```

## Rename a Folder

To rename a standard folder, issue a PATCH request to the `/services/data/{apiVersion}/connect/cms/folders/{folderId}` endpoint. Include only the `name` property in the request body.

```json
PATCH /services/data/{apiVersion}/connect/cms/folders/9PuSB000002yr570AA HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "name": "Renamed Assets"
}
```

**note:** Update only a folder's `name`. You can't move a folder to a different parent folder or rename a root folder.

## Delete a Folder

To delete a folder, issue a DELETE request to the `/services/data/{apiVersion}/connect/cms/folders/{folderId}` endpoint.

```json
DELETE /services/data/{apiVersion}/connect/cms/folders/9PuSB000002yr570AA HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

A successful request returns a `204 No Content` response. The response doesn't include a body.

**important:** You can delete only empty, non-root folders. If you try to delete a root folder or a folder that isn't empty, the API returns an HTTP 400 response.

## See Also

- [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md)
- [Create and Manage Emails](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-emails.md)
- API Reference: [Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-folder)
