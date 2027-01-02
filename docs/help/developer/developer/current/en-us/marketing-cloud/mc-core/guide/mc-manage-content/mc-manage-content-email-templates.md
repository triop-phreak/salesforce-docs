---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e62538affe91f8332c331f580f4cf38c9cae55ba5a789e05b5dfe9f647132708
title: Create and Manage Email Templates in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-email-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-email-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c983372ddaa8a042aeb9094e93f8c6b721cfd4e4b4c3b694d970af008cbafe31
products:
  - Marketing Cloud Next
---
# Create and Manage Email Templates in Marketing Cloud Next

Use the [CMS Contents](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_contents.htm) endpoints in Connect API to create and manage email templates in your marketing content workspace.

## Prerequisite

Retrieve the ID of the workspace to create the email template in. See [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md).

## Create an Email Template with HTML

To create an email template using raw HTML content, issue a POST request to the `/services/data/{apiVersion}/connect/cms/contents` endpoint.

This table lists the properties in the request body.

| Property                     | Data Type | Description                                                                                    |
| ---------------------------- | --------- | ---------------------------------------------------------------------------------------------- |
| `contentSpaceOrFolderId`     | string    | Required. The ID of the workspace to create the email template in.                             |
| `contentType`                | string    | Required. The type of content. To create an email template, specify `sfdc_cms__emailTemplate`. |
| `contentBody.sfdc_cms:title` | string    | Required. An identifying name for the email template.                                          |
| `contentBody.subjectLine`    | string    | Required. The default subject line for the email template.                                     |
| `contentBody.preheader`      | string    | Preview text that’s shown after the subject line in some email clients.                        |
| `contentBody.messagePurpose` | string    | The purpose of the email. Possible values are `promotional` or `transactional`.                |
| `contentBody.rawHtml`        | string    | Required. The HTML content of the email template.                                              |

This sample request shows how to create a basic HTML email template.

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentSpaceOrFolderId": "0ZuQZ0000004YSv0AM",
  "contentType": "sfdc_cms__emailTemplate",
  "contentBody": {
    "messagePurpose": "promotional",
    "preheader": "Updates, resources, and more — take a look at what’s ready.",
    "rawHtml": "<html><head><title>Sample HTML Email</title></head><body><h1>Welcome Back</h1><p>We have updates, resources, and new content ready for you. Explore what’s new and make the most of everything available to you.</p>",
    "sfdc_cms:title": "Sample HTML Email Template",
    "subjectLine": "What’s New"
  }
}
```

If the request is successful, the response includes metadata about the email template.

```json
{
  "contentKey": "MCNUSLTYAES5CLRKYWXFUXDXW2BM",
  "contentSpace": {
    "id": "0ZuQZ0000004YSv0AM",
    "resourceUrl": "/services/data/v68.0/connect/cms/spaces/0ZuQZ0000004YSv0AM"
  },
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__emailTemplate"
  },
  "isPublished": false,
  "managedContentId": "20YQZ0000007G3F2AU",
  "managedContentVariantId": "9PsQZ00000072oH0AQ",
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Sample HTML Email Template",
  "versionNumber": "1.0"
}
```

The email template is created in Draft status. To make it available for use in messages, copy the value of the `managedContentId` property, and then [publish the email template](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md).

## Create an Email Template with Components

To create an email template that uses components, issue a POST request to the `/services/data/{apiVersion}/connect/cms/contents` endpoint with an `sfdc_cms:block` structure.

This table lists the properties in the request body.

| Property                     | Data Type | Description                                                                                                |
| ---------------------------- | --------- | ---------------------------------------------------------------------------------------------------------- |
| `contentSpaceOrFolderId`     | string    | Required. The ID of the workspace to create the email template in.                                         |
| `contentType`                | string    | Required. The type of content. To create an email template, specify `sfdc_cms__emailTemplate`.             |
| `contentBody.sfdc_cms:title` | string    | Required. An identifying name for the email template.                                                      |
| `contentBody.subjectLine`    | string    | Required. The default subject line for the email template.                                                 |
| `contentBody.sfdc_cms:block` | object    | The structure of the component block. Each content node in the block requires a unique ID, such as a UUID. |

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentSpaceOrFolderId": "0ZuQZ0000004YSv0AM",
  "contentType": "sfdc_cms__emailTemplate",
  "contentBody": {
    "sfdc_cms:title": "Sample Component Email Template",
    "subjectLine": "Welcome to Our Newsletter",
    "preheader": "Check out what’s new",
    "messagePurpose": "promotional",
    "sfdc_cms:block": {
      "id": "GENERATE_UUID",
      "type": "sfdc_cms:documentBlock",
      "contentNodes": [
        {
          "id": "GENERATE_UUID",
          "type": "sfdc_cms:documentBlock",
          "contentNodes": [
            {
              "id": "GENERATE_UUID",
              "type": "sfdc_cms:paragraphBlock",
              "contentNodes": [
                {
                  "id": "GENERATE_UUID",
                  "type": "sfdc_cms:textBlock",
                  "text": "Welcome to our newsletter!"
                }
              ]
            }
          ]
        }
      ]
    }
  }
}
```

## Retrieve an Email Template

To retrieve details of an email template, issue a GET request to the `/services/data/{apiVersion}/connect/cms/contents/{contentKey}` endpoint. Replace `{contentKey}` with the unique ID or the API name of the email template.

```json
GET /services/data/{apiVersion}/connect/cms/contents/MCNUSLTYAES5CLRKYWXFUXDXW2BM HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response includes the email template details.

```json
{
  "contentKey": "MCNUSLTYAES5CLRKYWXFUXDXW2BM",
  "managedContentId": "20YQZ0000007G3F2AU",
  "managedContentVariantId": "9PsQZ00000072oH0AQ",
  "title": "Sample HTML Email Template",
  "status": {
    "status": "Draft"
  },
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__emailTemplate"
  },
  "contentBody": {
    "sfdc_cms:title": "Sample HTML Email Template",
    "subjectLine": "What’s New",
    "preheader": "Updates, resources, and more — take a look at what’s ready.",
    "rawHtml": "<html><head><title>Sample HTML Email</title></head><body><h1>Welcome Back</h1><p>We have updates, resources, and new content ready for you. Explore what’s new and make the most of everything available to you.</p>"
  },
  "contentSpace": {
    "id": "0ZuQZ0000004YSv0AM"
  }
}
```

## Update an Email Template

To update an email template, use the [retrieve endpoint](#retrieve-an-email-template) to find the `managedContentVariantId` of the email template. Next, issue a PUT request to the `/services/data/{apiVersion}/connect/cms/contents/variants/{variantId}` endpoint.

**note:** You can’t switch between raw HTML email templates and component-based email templates during an update.

This sample request shows how to update the content of an email template.

```json
PUT /services/data/{apiVersion}/connect/cms/contents/variants/9PsQZ00000072oH0AQ HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentBody": {
    "messagePurpose": "promotional",
    "preheader": "Updated preview text",
    "rawHtml": "<h1>Updated Content</h1><p>New content here</p>",
    "sfdc_cms:title": "Updated Template Title",
    "subjectLine": "Updated Subject"
  }
}
```

**note:** Include the full `contentBody` in PUT requests. If you omit properties from the request body, they’re deleted from the email template.

The email template remains in its current status (Draft or Published) after the update. To change the status, use the publish or unpublish endpoints.

## Clone an Email Template

To create a copy of an existing email template, issue a POST request to the `/services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone` endpoint. Replace `{contentKey}` with the unique ID or API name of the email template to clone.

```json
POST /services/data/{apiVersion}/connect/cms/contents/MCNUSLTYAES5CLRKYWXFUXDXW2BM/clone HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

The cloned email template is created in Draft status and includes all content body fields and structure from the original. To differentiate the clone from the original, update the cloned email template’s title.

## Delete an Email Template

To delete an email template, issue a DELETE request to the `/services/data/{apiVersion}/connect/cms/contents/variants/{variantId}` endpoint. Replace `{variantId}` with the `managedContentVariantId` of the email template.

**important:** Deleting an email is permanent and can’t be undone.

This sample request shows how to delete an email by providing its variant ID.

```json
DELETE /services/data/{apiVersion}/connect/cms/contents/variants/9PsQZ00000072oH0AQ HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

A successful deletion returns a `204 No Content` status with no response body.

## Publish an Email Template

To publish a draft email template and make it available for use in messages, see [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md).

## See Also

- [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md)
- [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md)
- [Search for Content](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-search.md)
- API Reference: [CMS Email Template Content](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-template)
