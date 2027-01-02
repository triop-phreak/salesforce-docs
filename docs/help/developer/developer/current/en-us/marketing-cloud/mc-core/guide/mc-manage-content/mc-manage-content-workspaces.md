---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8f729bff4a1ca35fdb0b1d1b128ebfe36e046e8cb09527cd99cf1c8fa917ceb
title: Manage Content Workspaces in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-workspaces.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f48559eca79bb7b925b71808048c4bd72c44e1d4c025b6750941e59d7c6526e
products:
  - Marketing Cloud Next
---
# Manage Content Workspaces in Marketing Cloud Next

Use content workspaces to organize and store your marketing content, such as emails and email templates. Use the [CMS Spaces](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_spaces.htm) endpoints in Connect API to create and manage workspaces.

## Create a Workspace

To create a workspace, issue a POST request to the `/services/data/{apiVersion}/connect/cms/spaces` endpoint.

| Property          | Data Type | Description                                                                    |
| ----------------- | --------- | ------------------------------------------------------------------------------ |
| `name`            | string    | Required. The workspace name.                                                  |
| `description`     | string    | A description of the workspace.                                                |
| `defaultLanguage` | string    | The default language locale for the workspace, such `ja_JP`.                   |
| `spaceType`       | string    | The type of workspace to create. Possible values are `Marketing` or `Content`. |
| `apiName`         | string    | An API name for the workspace.                                                 |

This sample request shows how to create a marketing workspace.

```json
POST /services/data/{apiVersion}/connect/cms/spaces HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "name": "MCN Workspace",
  "description": "Content for MCN Workspace",
  "defaultLanguage": "en_US",
  "spaceType": "Marketing",
  "apiName": "MCN_Workspace"
}
```

If the request is successful, the response includes metadata about the workspace.

```json
{
  "apiName": "MCN_Workspace",
  "createdBy": "005QZ000004x1CHYAY",
  "createdDate": "2026-03-23T18:01:08.000Z",
  "defaultLanguage": "en_US",
  "description": "Content for MCN Workspace",
  "fullyQualifiedName": "MCN_Workspace--marketing",
  "id": "0ZuQZ0000004YSv0AM",
  "isEnhancedSpace": true,
  "isFlowOrchestrationEnabled": true,
  "lastModifiedBy": "005QZ000004x1CHYAY",
  "lastModifiedDate": "2026-03-23T23:47:36.000Z",
  "name": "MCN Workspace",
  "rootFolderId": "9PuQZ0000004bLx0AI",
  "spaceType": {
    "apiName": "marketing"
  }
}
```

Copy the value of the `id` property. You use this ID to create content in the workspace.

## Retrieve a Workspace by ID

To retrieve details about a specific workspace, issue a GET request to the `/services/data/{apiVersion}/connect/cms/spaces/{contentSpaceOrFolderId}` endpoint.

```json
GET /services/data/{apiVersion}/connect/cms/spaces/0ZuQZ0000004YSv0AM HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response includes workspace details.

```json
{
  "apiName": "MCN_Workspace",
  "createdBy": "005QZ000004x1CHYAY",
  "createdDate": "2026-03-23T18:01:08.000Z",
  "defaultLanguage": "en_US",
  "description": "Content for MCN Workspace",
  "id": "0ZuQZ0000004YSv0AM",
  "name": "MCN Workspace",
  "rootFolderId": "9PuQZ0000004bLx0AI",
  "spaceType": {
    "apiName": "marketing"
  }
}
```

## Retrieve All Workspaces

To retrieve a list of all workspaces, issue a GET request to the `/services/data/{apiVersion}/connect/cms/spaces` endpoint. This table lists the query parameters that you can include in the request.

| Query Parameter | Data Type | Description                                                                                                    |
| --------------- | --------- | -------------------------------------------------------------------------------------------------------------- |
| `nameFragment`  | string    | A string of text to filter results by. The API returns only the workspaces with names that contain this value. |
| `page`          | int       | The page number of results to return. The first page of results is page `0`.                                   |
| `pageSize`      | int       | The number of results to return per page. The maximum value is 250. The default value is `25`.                 |

This code example shows how to retrieve a list of all workspaces.

```json
GET /services/data/{apiVersion}/connect/cms/spaces?pageSize=25 HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response includes a list of workspaces.

```json
{
  "currentPageUrl": "/services/data/v68.0/connect/cms/spaces?page=0&pageSize=250",
  "nextPageUrl": null,
  "previousPageUrl": null,
  "spaces": [
    {
      "apiName": "MCN_Workspace",
      "id": "0ZuQZ0000004YSv0AM",
      "name": "MCN Workspace",
      "spaceType": {
        "apiName": "marketing"
      }
    }
  ],
  "total": 1
}
```

Use the `id` value from a workspace to create content in that workspace.

## Update a Workspace

To update a workspace name or description, issue a PATCH request to the `/services/data/{apiVersion}/connect/cms/spaces/{contentSpaceOrFolderId}` endpoint. In the body of the request, include only the fields that you want to update.

**note:** You can’t change the ID of the workspace in a PATCH request.

This sample request shows how to change the name and description of a workspace.

```json
PATCH /services/data/{apiVersion}/connect/cms/spaces/0ZuQZ0000004YSv0AM HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "name": "Updated Workspace Name",
  "description": "Updated description for the workspace"
}
```

## See Also

- [Create and Manage Emails](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-emails.md)
- [Create and Manage Email Templates](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-email-templates.md)
- API Reference: [Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-workspaces)
