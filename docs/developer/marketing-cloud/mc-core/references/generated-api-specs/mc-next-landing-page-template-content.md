---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d59880c803bb9369b3b23bc925b404b7b4980d1ad7d29e127a26442a4b16638a
title: Content - Landing Page Template (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-landing-page-template-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0089716a86bc63e035125bce7135f2d63a6d00ff05219ef7e18e9af50b3cb6cc
products:
  - Marketing Cloud Next
---
Content - Landing Page Template (Connect API)

# Content - Landing Page Template (Connect API)

Manage landing page templates in Marketing Cloud Next by using Connect API.

Landing page templates use the `sfdc_cms__landingPageTemplate` content type, which is based on the `sfdc_cms__landingPage` content type. Templates are reusable starting points that authors use to build landing pages. To work with landing page templates, your org needs the Landing Page Templates and CMS Templates permissions.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create a landing page template | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=createLandingPageTemplate) | /services/data/{apiVersion}/connect/cms/contents |
| Get a landing page template | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=getLandingPageTemplate) | /services/data/{apiVersion}/connect/cms/contents/{contentKeyOrId} |
| Update a landing page template | [PUT](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=updateLandingPageTemplate) | /services/data/{apiVersion}/connect/cms/contents/variants/{variantId} |
| Clone a landing page template | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=cloneLandingPageTemplate) | /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone |
| Delete a landing page template | [DELETE](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=deleteLandingPageTemplate) | /services/data/{apiVersion}/connect/cms/contents/variants/{variantId} |

**Version:** v68.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Operations

### POST Create a landing page template.

`POST /services/data/{apiVersion}/connect/cms/contents`

Operation ID: `createLandingPageTemplate`.

Creates a landing page template in Draft status.

To get the ID for `contentSpaceOrFolderId`, see [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.html).

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `CreateLandingPageTemplateRequest`.

_Example: Landing Page Template_ Create a landing page template.

```
{
  "contentSpaceOrFolderId": "0ZuEXAMPLE00000000",
  "contentType": "sfdc_cms__landingPageTemplate",
  "title": "Product Launch Template",
  "urlName": "product-launch-template",
  "contentBody": {
    "sfdc_cms:title": "Product Launch Template",
    "sfdc_cms:description": "Starting point for product launch pages",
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

#### Responses

*   **201** The landing page template was created in Draft status.
    
    Media type: `application/json`. Schema: `LandingPageTemplateResponse`.
    
    _Example_
    
    ```
    {
      "contentKey": "MC0EXAMPLEKEY0000000000000",
      "contentType": {
        "fullyQualifiedName": "sfdc_cms__landingPageTemplate"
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
      "title": "Product Launch Template"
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
    

### GET Get a landing page template.

`GET /services/data/{apiVersion}/connect/cms/contents/{contentKeyOrId}`

Operation ID: `getLandingPageTemplate`.

Returns a landing page template. The response includes the `contentBody`, `contentType`, `status`, and identifiers, such as `managedContentId` and `managedContentVariantId`.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `contentKeyOrId` (path, string, required) The content key or the managed content ID of the landing page template.
    
    _Example_
    
    ```
    MC0EXAMPLEKEY0000000000000
    ```
    

#### Responses

*   **200** The landing page template was retrieved.
    
    Media type: `application/json`. Schema: `LandingPageTemplateResponse`.
    
    _Example_
    
    ```
    {
      "apiName": "MC0EXAMPLEKEY0000000000000",
      "contentBody": {
        "sfdc_cms:block": {
          "definition": "sfdc_cms/rootContentBlock",
          "type": "block",
          "children": []
        },
        "sfdc_cms:description": "Starting point for product launch pages",
        "sfdc_cms:seoProperties": {
          "title": "Product Launch"
        },
        "sfdc_cms:title": "Product Launch Template"
      },
      "contentKey": "MC0EXAMPLEKEY0000000000000",
      "contentSpace": {
        "id": "0ZuEXAMPLE00000000"
      },
      "contentType": {
        "fullyQualifiedName": "sfdc_cms__landingPageTemplate"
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
      "title": "Product Launch Template",
      "urlName": "product-launch-template"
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
    
*   **404** The requested landing page template or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### PUT Update a landing page template.

`PUT /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}`

Operation ID: `updateLandingPageTemplate`.

Updates the content of a landing page template. The status of the landing page template doesn't change. Include the complete content of the landing page template in the request. Properties that you omit in the update request are cleared.

To find the `managedContentVariantId` for the `variantId` parameter, [get the landing page template](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=getLandingPageTemplate) first.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `variantId` (path, string, required) The `managedContentVariantId` of the landing page template.
    
    _Example_
    
    ```
    9PsEXAMPLE00000000
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `UpdateLandingPageTemplateRequest`.

_Example: Update Template Content_ Update the content of a landing page template.

```
{
  "urlName": "product-launch-template",
  "contentBody": {
    "sfdc_cms:title": "Product Launch Template",
    "sfdc_cms:description": "Updated starting point for product launch pages",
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

#### Responses

*   **200** The landing page template was updated. Update responses don't include `contentVersion` or `variantVersion`.
    
    Media type: `application/json`. Schema: `LandingPageTemplateResponse`.
    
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
    
*   **404** The requested landing page template or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### DELETE Delete a landing page template.

`DELETE /services/data/{apiVersion}/connect/cms/contents/variants/{variantId}`

Operation ID: `deleteLandingPageTemplate`.

Permanently deletes a landing page template.

If the landing page template is published, [unpublish it](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-cms-resources?meta=unpublishContent) first.

To find the `managedContentVariantId` for the `variantId` parameter, [get the landing page template](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=getLandingPageTemplate) first.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `variantId` (path, string, required) The `managedContentVariantId` of the landing page template.
    
    _Example_
    
    ```
    9PsEXAMPLE00000000
    ```
    

#### Responses

*   **204** The landing page template was deleted. The response doesn't contain any content.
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
    
*   **404** The requested landing page template or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

### POST Clone a landing page template.

`POST /services/data/{apiVersion}/connect/cms/contents/{contentKey}/clone`

Operation ID: `cloneLandingPageTemplate`.

Creates a copy of a landing page template in Draft status. The title of the copy starts with "Copy Of."

The response doesn't include the `managedContentVariantId` of the copy. To find that value, [get the copy](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-landing-page-template-content?meta=getLandingPageTemplate).

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to Connect API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version, such as `v68.0`.
*   `contentKey` (path, string, required) The content key of the landing page template to clone.
    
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

*   **201** A copy of the landing page template was created in Draft status.
    
    Media type: `application/json`. Schema: `CloneLandingPageTemplateResponse`.
    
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
    
*   **404** The requested landing page template or variant wasn't found.
    
    Media type: `application/json`. Schema: `ErrorResponse`.
    

## Schemas

### CreateLandingPageTemplateRequest

The request body for creating a landing page template.

*   `contentSpaceOrFolderId` (_string_, required) The ID of the content workspace or folder that contains the landing page template.
*   `contentType` (_string_, required) The content type. For a landing page template, use `sfdc_cms__landingPageTemplate`.  
    Allowed values: `sfdc_cms__landingPageTemplate`.
*   `title` (_string_) The name of the landing page template in the workspace. If you omit it, Salesforce uses the value of `sfdc_cms:title`.
*   `urlName` (_string_) A unique URL name for the landing page template. If you omit it, Salesforce generates a value from the title.
*   `contentBody` (_LandingPageTemplateBody_, required)

### LandingPageTemplateResponse

A landing page template. Create, get, and update requests return this object.

*   `apiName` (_string_) The API name of the landing page template. Matches the content key.
*   `contentBody` (_LandingPageTemplateBody_)
*   `contentFqn` (_string_) The fully qualified name of the content item, which includes the workspace and content type.
*   `contentKey` (_string_) The unique key of the landing page template. Use this value to get or clone the landing page template.
*   `contentSpace` (_ResourceReference_)
*   `contentType` (_ContentType_)
*   `contentVersion` (_integer_) The version number of the content item. Not returned in update responses.
*   `createdBy` (_UserReference_)
*   `createdDate` (_string (date-time)_) The date and time when the content item was created, in ISO 8601 format.
*   `externalId` (_string_, nullable) The external ID of the content item.
*   `folder` (_ResourceReference_)
*   `isPublished` (_boolean_) Whether the landing page template is published.
*   `language` (_string_) The language of the content item, such as `en_US`.
*   `lastModifiedBy` (_UserReference_)
*   `lastModifiedDate` (_string (date-time)_) The date and time when the content item was last modified, in ISO 8601 format.
*   `managedContentId` (_string_) The ID of the landing page template. Use this value to publish or unpublish the landing page template.
*   `managedContentVariantId` (_string_) The ID of the variant. Use this value to update or delete the landing page template.
*   `managedContentVersionId` (_string_) The ID of the current version.
*   `status` (_ContentStatus_)
*   `title` (_string_) The name of the landing page template in the workspace.
*   `urlName` (_string_) The URL name of the landing page template.
*   `variantVersion` (_string_) The version of the variant, such as `1.1`. Not returned in update responses.

### ErrorResponse

Errors return an array of error objects.

Array of `Error`.

### UpdateLandingPageTemplateRequest

The request body for updating a landing page template.

*   `contentBody` (_LandingPageTemplateBody_, required)
*   `urlName` (_string_) The URL name of the landing page template. If you omit it, Salesforce regenerates the value from the title. To keep the current value, include it in the request.

### CloneLandingPageTemplateResponse

The result of a clone request. The copy is in Draft status.

*   `apiName` (_string_) The API name of the copy.
*   `cloneStatus` (_string_) The status of the clone operation.
*   `contentKey` (_string_) The content key of the copy.
*   `errorMessage` (_string_, nullable) The error message, if the clone operation failed.
*   `failedVariants` (_array of object_) The variants that weren't cloned.
*   `folder` (_ResourceReference_)
*   `managedContentId` (_string_) The managed content ID of the copy.
*   `resourceURL` (_string_) The URL of the copy.
*   `sourceContentKeyOrId` (_string_) The content key or ID of the landing page template that was cloned.
*   `title` (_string_) The title of the copy, which starts with "Copy Of."
*   `variants` (_array of object_) The variants of the copy.

### LandingPageTemplateBody

The content of the landing page template, including content management system (CMS) metadata.

In a response, `contentBody` can include system-generated properties, such as `lightning:dataProviders`, `sfdc_cms:variants`, and an `id` for each block.

*   `sfdc_cms:title` (_string_, required) The title of the landing page template.
*   `sfdc_cms:description` (_string_) A description that helps identify the landing page template in the CMS.
*   `sfdc_cms:seoProperties` (_SeoProperties_, required)
*   `sfdc_cms:block` (_ContentBlock_, required)

### ResourceReference

A reference to a workspace or folder.

*   `id` (_string_) The ID of the workspace or folder.
*   `resourceUrl` (_string_) The URL of the resource.

### ContentType

The content type of the content item.

*   `fullyQualifiedName` (_string_) The fully qualified name of the content type, such as `sfdc_cms__landingPageTemplate`.
*   `name` (_string_) The display name of the content type.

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

*   `errorCode` (_string_, required) The error code, such as `INVALID_API_INPUT`.
*   `message` (_string_, required) The error message.

### SeoProperties

The search engine optimization (SEO) properties.

*   `title` (_string_, required) The public page title.

### ContentBlock

The root content block. Use `sfdc_cms/rootContentBlock` as the definition. Add sections, columns, and content blocks as children to define the template layout.

*   `type` (_string_, required) The block type, such as `block`.
*   `definition` (_string_, required) The block definition. For the root block, use `sfdc_cms/rootContentBlock`.
*   `children` (_array of object_) The child blocks, such as sections, columns, and content blocks.
*   `id` (_string_, read-only) The system-generated ID of the block. Returned in responses only.