---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c00ab6b4c0add5ae75fed32c7cc8a6c3ba42ddd74392fb44d862c01ed10227d8
title: Create and Manage Landing Pages in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-landing-pages.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-landing-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b9d9b6c0b9f61384e7e52152c45198e061ac211c3f63475b5d681d71f8ec8ed
products:
  - Marketing Cloud Next
---
# Create and Manage Landing Pages in Marketing Cloud Next

Use the [content management system (CMS) Contents](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_contents.htm) endpoints in Connect REST API to create and manage landing page content in a marketing content workspace. A landing page stores its content in one of two ways: as raw HTML or as a structure of content blocks.

## Prerequisites

- To create a landing page, get the ID of the content workspace where you want to create it. Pass this ID as the `contentSpaceOrFolderId` field. See [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md).
- To delete a landing page that's part of a publication schedule, cancel the schedule first.

## Create a Landing Page with HTML

To author a landing page as raw HTML, send a `POST` request and include your markup in the `rawHtml` field. The HTML supports Handlebars expressions.

```text
POST /services/data/{apiVersion}/connect/cms/contents
```

This table lists the properties in the request body.

| Field                                      | Data Type | Description                                                                                |
| ------------------------------------------ | --------- | ------------------------------------------------------------------------------------------ |
| `contentSpaceOrFolderId`                   | string    | Required. The ID of the workspace or folder that contains the landing page.                |
| `contentType`                              | string    | Required. The content type. For a landing page, use `sfdc_cms__landingPage`.               |
| `title`                                    | string    | Required. The name of the landing page in the workspace.                                   |
| `urlName`                                  | string    | Required. The URL segment for the page's address.                                          |
| `contentBody`                              | object    | Required. The page content. The next rows describe its fields.                             |
| `contentBody.sfdc_cms:title`               | string    | Required. The page title.                                                                  |
| `contentBody.sfdc_cms:seoProperties.title` | string    | Required. The public page title that search engines use.                                   |
| `contentBody.rawHtml`                      | string    | Required. The page's HTML content. This field designates the page as an HTML landing page. |
| `contentBody.sfdc_cms:block`               | object    | Required. The root content block.                                                          |

This sample request shows how to create an HTML landing page.

```json
{
  "contentSpaceOrFolderId": "0ZuEXAMPLE00000000",
  "contentType": "sfdc_cms__landingPage",
  "title": "Spring Product Launch",
  "urlName": "spring-product-launch",
  "contentBody": {
    "sfdc_cms:title": "Spring Product Launch",
    "sfdc_cms:seoProperties": {
      "title": "Spring Product Launch"
    },
    "rawHtml": "<!DOCTYPE html><html><head><title>Spring Product Launch</title></head><body><h1>Spring Product Launch</h1><p>Shop the new collection.</p></body></html>",
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": []
    }
  }
}
```

In the request, replace `WORKSPACE_ID` with the ID of your content workspace.

Here's a sample response:

```json
{
  "contentKey": "MC0EXAMPLEKEY0000000000000",
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__landingPage"
  },
  "contentSpace": {
    "id": "WORKSPACE_ID"
  },
  "managedContentId": "20YEXAMPLE00000000",
  "managedContentVariantId": "9PsEXAMPLE00000000",
  "isPublished": false,
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Spring Product Launch"
}
```

The request creates the landing page in `Draft` status. Copy the `managedContentId` field value to update or publish the page later.

**note:** The response returns the `rawHtml` value with HTML-escaped characters (for example, `&lt;div&gt;`).

## Create a Landing Page with Components

To build a landing page from content blocks, provide a block structure in `sfdc_cms:block` and omit `rawHtml`. Each block has a `definition` and can hold child blocks in `children`.

```text
POST /services/data/{apiVersion}/connect/cms/contents
```

This table lists the properties of each block in `sfdc_cms:block`.

| Field        | Type   | Description                                                                                                                 |
| ------------ | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| `type`       | string | Required. The element type. Use `block`.                                                                                    |
| `definition` | string | Required. The block type, such as `lightning/section`. For the block types that a landing page uses, see the next table.    |
| `attributes` | object | The block's settings. Required attributes depend on the block type. For example, `lightning/column` requires `columnWidth`. |
| `children`   | array  | An array of child blocks. The block type determines which child blocks are allowed and how many.                            |
| `id`         | string | A unique ID for the block. If you omit it, an ID is generated.                                                              |

Blocks follow a fixed hierarchy. The root block contains sections, each section contains columns, and each column contains content blocks.

| Block                       | Required Attributes              | Contains                                                                                                                                                                                                                                                        |
| --------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sfdc_cms/rootContentBlock` | None                             | Sections (`lightning/section`).                                                                                                                                                                                                                                 |
| `lightning/section`         | None                             | 1–12 columns (`lightning/column`). A section must contain at least one column.                                                                                                                                                                                  |
| `lightning/column`          | `columnWidth`, from 1 through 12 | Content blocks, such as `lightning/heading`, `lightning/paragraph`, `lightning/image`, `lightning/button`, and `lightning/form`. For each block's attributes, see [Content Component Blocks](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-component-blocks/mc-manage-component-blocks-content.md). |

This sample request shows how to create a landing page from content blocks.

```json
{
  "contentSpaceOrFolderId": "0ZuEXAMPLE00000000",
  "contentType": "sfdc_cms__landingPage",
  "title": "Spring Product Launch",
  "urlName": "spring-product-launch",
  "contentBody": {
    "sfdc_cms:title": "Spring Product Launch",
    "sfdc_cms:seoProperties": {
      "title": "Spring Product Launch"
    },
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": [
        {
          "type": "block",
          "definition": "lightning/section",
          "children": []
        }
      ]
    }
  }
}
```

## Retrieve a Landing Page

To get the details of a landing page, send a `GET` request with its `contentKey`. The `contentKey` is the unique ID or API name of the landing page.

```text
GET /services/data/{apiVersion}/connect/cms/contents/{contentKey}
```

The response includes the `contentBody`, `contentType`, `status`, and identifiers, such as `managedContentId` and `managedContentVariantId`.

This sample request shows how to retrieve a landing page.

```text
GET /services/data/{apiVersion}/connect/cms/contents/MC0EXAMPLEKEY0000000000000
```

Here's a sample response:

```json
{
  "apiName": "MC0EXAMPLEKEY0000000000000",
  "contentBody": {
    "rawHtml": "&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;&lt;title&gt;Spring Product Launch&lt;/title&gt;&lt;/head&gt;&lt;body&gt;&lt;h1&gt;Spring Product Launch&lt;/h1&gt;&lt;p&gt;Shop the new collection.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;",
    "sfdc_cms:block": {
      "definition": "sfdc_cms/rootContentBlock",
      "type": "block",
      "children": []
    },
    "sfdc_cms:seoProperties": {
      "title": "Spring Product Launch"
    },
    "sfdc_cms:title": "Spring Product Launch"
  },
  "contentKey": "MC0EXAMPLEKEY0000000000000",
  "contentSpace": {
    "id": "0ZuEXAMPLE00000000"
  },
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__landingPage",
    "name": "Landing Page"
  },
  "isPublished": false,
  "language": "en_US",
  "managedContentId": "20YEXAMPLE00000000",
  "managedContentVariantId": "9PsEXAMPLE00000000",
  "managedContentVersionId": "5OUEXAMPLE00000000",
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Spring Product Launch",
  "urlName": "spring-product-launch"
}
```

## Update a Landing Page

To update a landing page, first retrieve the landing page to get the `managedContentVariantId`. Then, send a `PUT` request and wrap the content in the `contentBody` field.

```text
PUT /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}
```

Include the complete `contentBody` in the request. If the request omits properties, the values of those properties are cleared. The status of the page doesn't change. The response returns the updated landing page.

This sample request shows how to update a landing page.

```json
{
  "contentBody": {
    "sfdc_cms:title": "Spring Product Launch",
    "sfdc_cms:seoProperties": {
      "title": "Spring Product Launch"
    },
    "rawHtml": "<!DOCTYPE html><html><body><h1>Spring Product Launch</h1><p>Now with free shipping.</p></body></html>",
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": []
    }
  }
}
```

## Clone a Landing Page

To copy a landing page, send a `POST` request with its `contentKey` and an empty request body.

```text
POST /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone
```

The copy is created in `Draft` status with the same body fields. The response returns the copy's `contentKey` and `managedContentId`. To update or delete the copy, you need its `managedContentVariantId`. To get it, retrieve the copy.

## Delete a Landing Page

To delete a landing page, first retrieve the landing page to get the `managedContentVariantId`. Then, send a `DELETE` request.

```text
DELETE /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}
```

This sample request shows how to delete a landing page.

```text
DELETE /services/data/v69.0/connect/cms/contents/variants/9PsXXXXXXXXXXXXXXX
```

A successful request returns `204 No Content`.

**warning:** Deleting a landing page is permanent.

## Publish a Landing Page

To make a landing page accessible to visitors, publish it. Publishing makes the page available on the marketing site at its URL.

```text
POST /services/data/{apiVersion}/connect/cms/contents/publish
```

In the request body, provide the `managedContentId` (or the `managedContentVariantId`) in the `contentIds` field. Specify the content ID, not the content key.

```json
{
  "contentIds": ["MANAGED_CONTENT_ID"]
}
```

The publishing process is asynchronous. The response returns a staged deployment. To list the channels in your workspace, send a `GET` request to `/services/data/{apiVersion}/connect/cms/channels`. For more about publishing, see [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md).

## See Also

- [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md)
- [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md)
- [Search for Content](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-search.md)
- API Reference: [CMS Contents](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-workspaces?meta=Summary)
