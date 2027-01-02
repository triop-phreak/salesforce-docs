---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fd0788c2fcfe0339bb945fa21c0c3850e831c004eb46866de45e5b89b937765
title: Content - Landing Page (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-landing-page-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f242bc82a9d4ae01b2dbe0b6ea4035866a7c2e0229be8cda48ac195439d8098
products:
  - Marketing Cloud Next
---
Content - Landing Page (Connect API)

# Content - Landing Page (Connect API)

Manage landing pages in Marketing Cloud Next by using Connect API.

Landing pages use the `sfdc_cms__landingPage` content type. A landing page stores its content in one of two ways: as raw HTML in the `rawHtml` property, or as a hierarchical block structure in the `sfdc_cms:block` property.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create a landing page | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=createLandingPage) | /services/data/{apiVersion}/connect/cms/contents |
| Get a landing page | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=getLandingPage) | /services/data/{apiVersion}/connect/cms/contents/{contentKeyOrId} |
| Update a landing page | [PUT](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=updateLandingPage) | /services/data/{apiVersion}/connect/cms/contents/variants/{variantId} |
| Clone a landing page | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=cloneLandingPage) | /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone |
| Delete a landing page | [DELETE](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=deleteLandingPage) | /services/data/{apiVersion}/connect/cms/contents/variants/{variantId} |

**Version:** v68.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Operations

### POST Create a landing page.

`POST /services/data/{apiVersion}/connect/cms/contents`

Operation ID: `createLandingPage`.

Creates a landing page in Draft status. To create an HTML landing page, include `rawHtml` in `contentBody`. To create a landing page from components, omit `rawHtml` and add child blocks to `sfdc_cms:block`.

To get the ID for `contentSpaceOrFolderId`, see [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.html).

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `CreateLandingPageRequest`.

_Example: HTML Landing Page_ Create an HTML landing page.

```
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

#### Responses

*   **201** The landing page was created in Draft status. The response returns the `rawHtml` value with HTML-escaped characters, such as `&lt;div&gt;`.
    
    Media type: `application/json`. Schema: `LandingPageResponse`.
    
    _Example_
    
    ```
    {
      "contentKey": "MC0EXAMPLEKEY0000000000000",
      "contentType": {
        "fullyQualifiedName": "sfdc_cms__landingPage"
      },
      "contentSpace": {
        "id": "0ZuEXAMPLE00000000"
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
    
*   **400** The request is invalid.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Missing Public Page Title_ The request doesn't include a public page title.
    
    ```
    [
      {
        "errorCode": "INVALID_API_INPUT",
        "message": "Public Page Title: Complete this field."
      }
    ]
    ```
    
*   **401** The access token is missing, invalid, or expired.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **403** You don't have permission to perform this action.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Insufficient Access_ Required access isn't enabled.
    
    ```
    [
      {
        "errorCode": "INSUFFICIENT_ACCESS_OR_READONLY",
        "message": "This feature is not currently enabled for this user."
      }
    ]
    ```
    

### GET Get a landing page.

`GET /services/data/{apiVersion}/connect/cms/contents/{contentKeyOrId}`

Operation ID: `getLandingPage`.

Returns a landing page. The response includes the `contentBody`, `contentType`, `status`, and identifiers, such as `managedContentId` and `managedContentVariantId`.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `contentKeyOrId` (path, string, required) The content key or the managed content ID of the landing page.
    
    _Example_
    
    ```
    MC0EXAMPLEKEY0000000000000
    ```
    

#### Responses

*   **200** The landing page was retrieved.
    
    Media type: `application/json`. Schema: `LandingPageResponse`.
    
    _Example_
    
    ```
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
    
*   **401** The access token is missing, invalid, or expired.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **404** The requested landing page or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### PUT Update a landing page.

`PUT /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}`

Operation ID: `updateLandingPage`.

Updates the content of a landing page. The status of the landing page doesn't change. Include the complete content of the landing page in the request. Properties that you omit in the update request are cleared.

To find the `managedContentVariantId` for the `variantId` parameter, [get the landing page](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=getLandingPage) first.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `variantId` (path, string, required) The `managedContentVariantId` of the landing page.
    
    _Example_
    
    ```
    9PsEXAMPLE00000000
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `UpdateLandingPageRequest`.

_Example: Update HTML Content_ Update the HTML content of a landing page.

```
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

#### Responses

*   **200** The landing page was updated. Update responses don't include `contentVersion` or `variantVersion`.
    
    Media type: `application/json`. Schema: `LandingPageResponse`.
    
*   **400** The request is invalid.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Missing Public Page Title_ The request doesn't include a public page title.
    
    ```
    [
      {
        "errorCode": "INVALID_API_INPUT",
        "message": "Public Page Title: Complete this field."
      }
    ]
    ```
    
*   **401** The access token is missing, invalid, or expired.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **404** The requested landing page or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### DELETE Delete a landing page.

`DELETE /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}`

Operation ID: `deleteLandingPage`.

Permanently deletes a landing page.

If the landing page is published, [unpublish it](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-cms-resources?meta=unpublishContent) first. If the landing page is part of a publication schedule, cancel the schedule first.

To find the `managedContentVariantId` for the `variantId` parameter, [get the landing page](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=getLandingPage) first.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `variantId` (path, string, required) The `managedContentVariantId` of the landing page.
    
    _Example_
    
    ```
    9PsEXAMPLE00000000
    ```
    

#### Responses

*   **204** The landing page was deleted. The response doesn't contain any content.
*   **401** The access token is missing, invalid, or expired.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **404** The requested landing page or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### POST Clone a landing page.

`POST /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone`

Operation ID: `cloneLandingPage`.

Creates a copy of a landing page in Draft status. The title of the copy starts with "Copy Of."

The response doesn't include the `managedContentVariantId` of the copy. To get that value, [get the copy](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-content?meta=getLandingPage).

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `contentKey` (path, string, required) The content key of the landing page to clone.
    
    _Example_
    
    ```
    MC0EXAMPLEKEY0000000000000
    ```
    

#### Request body (required)

An empty object.

Media type: `application/json`. Schema: `object`.

_Example_

```
{}
```

#### Responses

*   **201** A copy of the landing page was created in Draft status.
    
    Media type: `application/json`. Schema: `CloneLandingPageResponse`.
    
*   **400** The request is invalid.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Missing Public Page Title_ The request doesn't include a public page title.
    
    ```
    [
      {
        "errorCode": "INVALID_API_INPUT",
        "message": "Public Page Title: Complete this field."
      }
    ]
    ```
    
*   **401** The access token is missing, invalid, or expired.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication credentials are missing or invalid.
    
    ```
    [
      {
        "errorCode": "UNAUTHORIZED",
        "message": "Authentication credentials are missing or invalid"
      }
    ]
    ```
    
*   **404** The requested landing page or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

## Schemas

### CreateLandingPageRequest

The request body for creating a landing page.

*   `contentSpaceOrFolderId` (_string_, required) The ID of the content workspace or folder that contains the landing page.
*   `contentType` (_string_, required) The content type. For a landing page, use `sfdc_cms__landingPage`.  
    Allowed values: `sfdc_cms__landingPage`.
*   `title` (_string_) The name of the landing page in the workspace. If you omit it, the value of `sfdc_cms:title` is used.
*   `urlName` (_string_) A unique URL name for the landing page. If you omit it, Salesforce generates a value from the title.
*   `contentBody` (_LandingPageBody_, required)

### LandingPageResponse

A landing page. Create, get, and update requests return this object.

*   `apiName` (_string_) The API name of the landing page. Matches the content key.
*   `contentBody` (_LandingPageBody_)
*   `contentFqn` (_string_) The fully qualified name of the content item, which includes the workspace and content type.
*   `contentKey` (_string_) The unique key of the landing page. Use this value to get or clone the landing page.
*   `contentSpace` (_ResourceReference_)
*   `contentType` (_ContentType_)
*   `contentVersion` (_integer_) The version number of the content item. Not returned in update responses.
*   `createdBy` (_UserReference_)
*   `createdDate` (_string (date-time)_) The date and time when the content item was created, in ISO 8601 format.
*   `externalId` (_string_, nullable) The external ID of the content item.
*   `folder` (_ResourceReference_)
*   `isPublished` (_boolean_) Whether the landing page is published.
*   `language` (_string_) The language of the content item, such as `en_US`.
*   `lastModifiedBy` (_UserReference_)
*   `lastModifiedDate` (_string (date-time)_) The date and time when the content item was last modified, in ISO 8601 format.
*   `managedContentId` (_string_) The ID of the landing page. Use this value to publish or unpublish the landing page.
*   `managedContentVariantId` (_string_) The ID of the variant. Use this value to update or delete the landing page.
*   `managedContentVersionId` (_string_) The ID of the current version.
*   `status` (_ContentStatus_)
*   `title` (_string_) The name of the landing page in the workspace.
*   `urlName` (_string_) The URL name of the landing page.
*   `variantVersion` (_string_) The version of the variant, such as `1.1`. Not returned in update responses.

### ErrorResponse

Errors return an array of error objects.

Array of `Error`.

### UpdateLandingPageRequest

The request body for updating a landing page.

*   `contentBody` (_LandingPageBody_, required)
*   `urlName` (_string_) The URL name of the landing page. If you omit it, Salesforce regenerates the value from the title. To keep the current value, include it in the request.

### CloneLandingPageResponse

The result of a clone request. The copy is in Draft status.

*   `apiName` (_string_) The API name of the copy.
*   `cloneStatus` (_string_) The status of the clone operation.
*   `contentKey` (_string_) The content key of the copy.
*   `errorMessage` (_string_, nullable) The error message, if the clone operation failed.
*   `failedVariants` (_array of object_) The variants that weren't cloned.
*   `folder` (_ResourceReference_)
*   `managedContentId` (_string_) The managed content ID of the copy.
*   `resourceURL` (_string_) The URL of the copy.
*   `sourceContentKeyOrId` (_string_) The content key or ID of the landing page that was cloned.
*   `title` (_string_) The title of the copy, which starts with "Copy Of."
*   `variants` (_array of object_) The variants of the copy.

### LandingPageBody

The content of the landing page, including CMS metadata. A landing page must contain HTML content or child blocks. If a request has no `rawHtml` value and the root block has no children, the request fails with an `INVALID_FIELD` error.

In a response, `contentBody` can include system-generated properties, such as `lightning:dataProviders`, `sfdc_cms:variants`, and an `id` for each block.

*   `sfdc_cms:title` (_string_, required) The title of the landing page.
*   `sfdc_cms:description` (_string_) A description that helps identify the landing page in the CMS.
*   `sfdc_cms:seoProperties` (_SeoProperties_, required)
*   `rawHtml` (_string_) The HTML content of the page, which can include Handlebars expressions. Include this property to create an HTML landing page. Responses return this value with HTML-escaped characters.
*   `sfdc_cms:block` (_ContentBlock_, required)

### ResourceReference

A reference to a workspace or folder.

*   `id` (_string_) The ID of the workspace or folder.
*   `resourceUrl` (_string_) The URL of the resource.

### ContentType

The content type of the content item.

*   `fullyQualifiedName` (_string_) The fully qualified name of the content type, such as `sfdc_cms__landingPage`.
*   `name` (_string_) The display name of the content type, such as `Landing Page`.

### UserReference

A reference to a user.

*   `id` (_string_) The ID of the user.
*   `name` (_string_) The name of the user.
*   `resourceUrl` (_string_) The URL of the user resource.

### ContentStatus

The status of the content item.

*   `label` (_string_) The display label of the status.
*   `status` (_string_) The status, such as `Draft` or `Published`.

### Error

*   `errorCode` (_string_, required) The error code, such as `INVALID_API_INPUT` or `INVALID_FIELD`.
*   `message` (_string_, required) The error message.

### SeoProperties

The search engine optimization (SEO) properties.

*   `title` (_string_, required) The public page title.

### ContentBlock

The root content block. Use `sfdc_cms/rootContentBlock` as the definition. For an HTML landing page, use a root block with an empty `children` array. For a landing page built from components, add sections, columns, and content blocks as children.

*   `type` (_string_, required) The block type, such as `block`.
*   `definition` (_string_, required) The block definition. For the root block, use `sfdc_cms/rootContentBlock`.
*   `children` (_array of object_) The child blocks, such as sections, columns, and content blocks.
*   `id` (_string_, read-only) The system-generated ID of the block. Returned in responses only.