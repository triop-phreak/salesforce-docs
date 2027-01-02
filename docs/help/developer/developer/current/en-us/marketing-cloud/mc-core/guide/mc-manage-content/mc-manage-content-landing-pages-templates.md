---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e89e6e63b7c7740a7e0d7f1c2fc55e2c33d8272e90c42e5f79a1275be1eea67
title: Create and Manage Landing Page Templates in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-landing-pages-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-landing-pages-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3c38782dabd3fd77c9a075816c20b82648971c23ee9a101845907353e5efbbb
products:
  - Marketing Cloud Next
---
# Create and Manage Landing Page Templates in Marketing Cloud Next

Use the [content management system (CMS) Contents](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_contents.htm) endpoints in Connect API to create and manage landing page templates programmatically. A landing page template is a reusable blueprint for building landing pages in a content workspace. Templates use the `sfdc_cms__landingPageTemplate` content type, which inherits from the `sfdc_cms__landingPage` content type.

## Prerequisites

- To create a landing page template, get the ID of the content workspace where you want to create it. Pass this ID as the `contentSpaceOrFolderId` field. See [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md).
- Landing page templates require the Landing Page Templates and CMS Templates org permissions.
- To delete a template that's part of a publication schedule, cancel the schedule first.

## Create a Landing Page Template with Components

To build a landing page template from content blocks, provide a block structure in `sfdc_cms:block`. The blocks define a structured layout of sections and columns that authors can extend.

To create a landing page template, send a `POST` request to the contents endpoint.

```text
POST /services/data/{apiVersion}/connect/cms/contents
```

This table lists the properties in the request body.

| Field                                      | Data Type | Description                                                                                                                                    |
| ------------------------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `contentSpaceOrFolderId`                   | string    | Required. ID of the content workspace or folder to create the template in.                                                                     |
| `contentType`                              | string    | Required. Must be `sfdc_cms__landingPageTemplate`.                                                                                             |
| `title`                                    | string    | The name of the template in the workspace.                                                                                                     |
| `urlName`                                  | string    | A unique URL name for the template.                                                                                                            |
| `contentBody.sfdc_cms:title`               | string    | Required. The title of the template.                                                                                                           |
| `contentBody.sfdc_cms:seoProperties.title` | string    | Required. The public page title. The template schema omits this property, but the template inherits the value from the landing page base type. |
| `contentBody.sfdc_cms:block`               | object    | Required. The root content block. Use `sfdc_cms/rootContentBlock` as the definition.                                                           |

This sample request shows how to create a landing page template with components.

```json
{
  "contentSpaceOrFolderId": "0ZuXXXXXXXXXXXXXXX",
  "contentType": "sfdc_cms__landingPageTemplate",
  "title": "Product Launch Template",
  "urlName": "product-launch-template",
  "contentBody": {
    "sfdc_cms:title": "Product Launch Template",
    "sfdc_cms:seoProperties": {
      "title": "Product Launch"
    },
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": []
    }
  }
}
```

Here's a sample response:

```json
{
  "contentKey": "MCXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__landingPageTemplate",
    "name": "Landing Page Template"
  },
  "managedContentId": "20YXXXXXXXXXXXXXXX",
  "managedContentVariantId": "9PsXXXXXXXXXXXXXXX",
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Product Launch Template",
  "urlName": "product-launch-template"
}
```

**note:** The request creates the template in the `Draft` status. Copy the `managedContentId` field value to publish the template later.

## Create a Landing Page Template with HTML

To create an HTML-based template, include a `rawHtml` string in `contentBody` instead of building a component tree. The `rawHtml` property supports HTML and Handlebars expressions.

```text
POST /services/data/{apiVersion}/connect/cms/contents
```

This table lists the additional property for an HTML-based template.

| Property              | Data Type | Description                                                                                          |
| --------------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `contentBody.rawHtml` | string    | Required. Raw HTML and Handlebars markup for the template. Responses return this value HTML-escaped. |

This sample request shows how to create an HTML-based landing page template.

```json
{
  "contentSpaceOrFolderId": "0ZuXXXXXXXXXXXXXXX",
  "contentType": "sfdc_cms__landingPageTemplate",
  "title": "HTML Promo Template",
  "urlName": "html-promo-template",
  "contentBody": {
    "sfdc_cms:title": "HTML Promo Template",
    "sfdc_cms:seoProperties": {
      "title": "Promo"
    },
    "rawHtml": "<section><h1>{{title}}</h1></section>",
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": []
    }
  }
}
```

## Retrieve a Landing Page Template

To get the details of a template, send a `GET` request with the template's `contentKey`.

```text
GET /services/data/{apiVersion}/connect/cms/contents/{contentKey}
```

This sample request shows how to retrieve a landing page template.

```text
GET /services/data/v69.0/connect/cms/contents/MCXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

The response includes the `contentBody`, `status`, and identifiers, such as `managedContentVariantId`.

Here's a sample response:

```json
{
  "apiName": "MCXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "contentBody": {
    "sfdc_cms:block": {
      "definition": "sfdc_cms/rootContentBlock",
      "type": "block",
      "children": [],
      "id": "5f0c1a2e-8d3b-4c6a-9e7f-1b2c3d4e5f60"
    },
    "sfdc_cms:seoProperties": {
      "title": "Product Launch Template",
      "isIndexed": false
    },
    "sfdc_cms:title": "Product Launch Template"
  },
  "contentKey": "MCXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "contentSpace": {
    "id": "0ZuXXXXXXXXXXXXXXX"
  },
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__landingPageTemplate",
    "name": "Landing Page Template"
  },
  "isPublished": false,
  "language": "en_US",
  "managedContentId": "20YXXXXXXXXXXXXXXX",
  "managedContentVariantId": "9PsXXXXXXXXXXXXXXX",
  "managedContentVersionId": "5OUXXXXXXXXXXXXXXX",
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Product Launch Template",
  "urlName": "product-launch-template"
}
```

## Update a Landing Page Template

To update a landing page template, first retrieve it. The response includes the `managedContentVariantId` and the current `contentBody` of the template.

```text
PUT /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}
```

The request replaces the `contentBody` of the variant. Include the complete `contentBody` that you want in the template. If the request omits properties, the values of those properties are cleared.

This sample request shows how to update a landing page template.

```json
{
  "contentBody": {
    "sfdc_cms:title": "Product Launch Template (Fall)",
    "sfdc_cms:seoProperties": {
      "title": "Product Launch"
    },
    "sfdc_cms:block": {
      "type": "block",
      "definition": "sfdc_cms/rootContentBlock",
      "children": []
    }
  }
}
```

## Clone a Landing Page Template

To copy a template, send a `POST` request with its `contentKey` and an empty request body.

```text
POST /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone
```

The copy is created in `Draft` status, and the title is prefixed with "Copy Of." The response omits the `managedContentVariantId`, which you need to update or delete the copy. To get this ID, retrieve the copy with its `contentKey`.

This sample request shows how to clone a landing page template.

```text
POST /services/data/v69.0/connect/cms/contents/MCXXXXXXXXXXXXXXXXXXXXXXXXXXX/clone
```

Here's a sample response:

```json
{
  "apiName": "MCYYYYYYYYYYYYYYYYYYYYYYYYYYY",
  "cloneStatus": {
    "label": "Success",
    "status": "Success"
  },
  "contentKey": "MCYYYYYYYYYYYYYYYYYYYYYYYYYYY",
  "errorMessage": null,
  "failedVariants": [],
  "folder": {
    "id": "9PuXXXXXXXXXXXXXXX"
  },
  "managedContentId": "20YYYYYYYYYYYYYYYY",
  "resourceURL": "/services/data/v69.0/connect/cms/contents/MCYYYYYYYYYYYYYYYYYYYYYYYYYYY",
  "sourceContentKeyOrId": "MCXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "title": "Copy Of Product Launch Template",
  "variants": []
}
```

## Delete a Landing Page Template

To delete a template, send a `DELETE` request to the variants endpoint with the template's `managedContentVariantId`.

```text
DELETE /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}
```

A successful request returns `204 No Content`.

This sample request shows how to delete a landing page template.

```text
DELETE /services/data/v69.0/connect/cms/contents/variants/9PsXXXXXXXXXXXXXXX
```

## Publish a Landing Page Template

Publishing makes the template available to authors in the landing page builder.

```text
POST /services/data/{apiVersion}/connect/cms/contents/publish
```

In the request body, provide the `managedContentId` in the `contentIds` field. Specify the content ID, and not the content key.

This sample request shows how to publish a landing page template.

```json
{
  "contentIds": ["20YXXXXXXXXXXXXXXX"]
}
```

Unlike the publishing process for a landing page, the process for a template is synchronous, and the template moves to the `Published` status. Retrieve the template to confirm that `isPublished` is `true`.

Here's a sample response:

```json
{
  "deploymentId": "0jkXXXXXXXXXXXXXXX",
  "description": "#DEPLOYED",
  "publishDate": "2026-08-24T13:26:32.000Z"
}
```

## See Also

- [Manage Content with the CMS API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content.md)
- [Create and Manage Landing Pages with the CMS API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content.md)
- [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md)
