---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c829dbd5f8e9b15bde79dfc85e1154a056b0b372844e149528cf61c58261ba5f
title: Content - Brand (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-brand-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-brand-content
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c40a6f3056c104806acab57aaaf3d86d2e897439df4fc282b0196b8638877cf
products:
  - Marketing Cloud Next
---
Content - Brand (Connect API)

# Content - Brand (Connect API)

Create and retrieve brand content in a Marketing Cloud Next content workspace by using Connect API. Brand content defines design tokens, including colors, typography, spacing, and borders.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create brand content | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-brand-content?meta=createBrand) | /services/data/{apiVersion}/connect/cms/contents |
| Retrieve brand content | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-brand-content?meta=getBrand) | /services/data/{apiVersion}/connect/cms/contents/{contentId} |

**Version:** v68.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Operations

### POST Create brand content.

`POST /services/data/{apiVersion}/connect/cms/contents`

Operation ID: `createBrand`.

#### Parameters

*   `Authorization` (header, string, required) A unique
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version

#### Request body (required)

Media type: `application/json`. Schema: `BrandRequest`.

#### Responses

*   **201** The brand content was created or retrieved.
    
    Media type: `application/json`. Schema: `BrandResponse`.
    
*   **400** The request is invalid.
    
    Media type: `application/json`. Schema: `Error`.
    
*   **401** The access token is missing
    
    Media type: `application/json`. Schema: `Error`.
    
*   **403** You don't have permission to perform this action.
    
    Media type: `application/json`. Schema: `Error`.
    

### GET Retrieve brand content.

`GET /services/data/{apiVersion}/connect/cms/contents/{contentId}`

Operation ID: `getBrand`.

#### Parameters

*   `Authorization` (header, string, required) A unique
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `apiVersion` (path, string, required) The Salesforce API version
*   `contentId` (path, string, required) The ID of the brand content item.

#### Responses

*   **200** The brand content was created or retrieved.
    
    Media type: `application/json`. Schema: `BrandResponse`.
    
*   **401** The access token is missing
    
    Media type: `application/json`. Schema: `Error`.
    
*   **404** The requested brand content wasn't found.
    
    Media type: `application/json`. Schema: `Error`.
    

## Schemas

### BrandRequest

*   `contentSpaceOrFolderId` (_string_, required) The ID of the content workspace or folder that contains the brand.
*   `contentType` (_string_, required) The brand content type.  
    Allowed values: `sfdc_cms__brand`.
*   `contentBody` (_BrandBody_, required)

_Example_

```
{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__brand",
  "contentBody": {
    "sfdc_cms:title": "Corporate Brand",
    "sfdc_cms:description": "Primary brand for marketing communications",
    "colorScheme": {
      "root": "#FFFFFF",
      "contrast": "#000000",
      "primaryAccent": "#0176D3",
      "primaryAccentDerived": "#014486",
      "primaryAccentContrast": "#FFFFFF",
      "primaryAccentContrastDerived": "#F0F8FF",
      "neutral": "#747474"
    },
    "borderRadius": {
      "square": {
        "value": 0,
        "unit": "px"
      },
      "round": {
        "value": 8,
        "unit": "px"
      }
    }
  }
}
```

### BrandResponse

*   `managedContentId` (_string_) The managed content ID.
*   `managedContentVariantId` (_string_) The managed content variant ID.
*   `contentKey` (_string_) The content key.
*   `contentBody` (_BrandBody_)

_Example_

```
{
  "managedContentId": "20YSB000004SkOz2AK",
  "managedContentVariantId": "9PsSB0000045XAj0AM",
  "contentKey": "MCJUR5WKNRHZFP7NAUQOMMNJ7CI4",
  "contentBody": {
    "sfdc_cms:title": "Corporate Brand",
    "sfdc_cms:description": "Primary brand for marketing communications",
    "colorScheme": {
      "root": "#FFFFFF",
      "contrast": "#000000",
      "primaryAccent": "#0176D3",
      "primaryAccentDerived": "#014486",
      "primaryAccentContrast": "#FFFFFF",
      "primaryAccentContrastDerived": "#F0F8FF",
      "neutral": "#747474"
    },
    "borderRadius": {
      "square": {
        "value": 0,
        "unit": "px"
      },
      "round": {
        "value": 8,
        "unit": "px"
      }
    }
  }
}
```

### Error

*   `errorCode` (_string_, required) The error code.
*   `message` (_string_, required) A description of the error.

### BrandBody

*   `sfdc_cms:title` (_string_, required) The brand title.
*   `sfdc_cms:description` (_string_) A description of the brand.  
    Maximum length: 255.
*   `colorScheme` (_ColorScheme_, required)
*   `colorGroup` (_object_) The text and button color configuration.
*   `typography` (_object_) The heading
*   `spacing` (_object_) The spacing scale configuration.
    
    Additional properties: `SpacingValue`.
    
*   `margin` (_object_) The margin scale configuration.
    
    Additional properties: `SpacingValue`.
    
*   `padding` (_object_) The padding scale configuration.
    
    Additional properties: `SpacingValue`.
    
*   `borderWeight` (_object_) The border weight scale configuration.
    
    Additional properties: `DimensionValue`.
    
*   `borderRadius` (_object_) The border radius scale configuration.
    
    Additional properties: `DimensionValue`.
    

### ColorScheme

*   `root` (_string_, required) The root background color.
*   `contrast` (_string_, required) The default foreground color.
*   `primaryAccent` (_string_, required) The primary accent color.
*   `primaryAccentDerived` (_string_, required) A derived primary accent color.
*   `primaryAccentContrast` (_string_, required) The contrast color for primary accent backgrounds.
*   `primaryAccentContrastDerived` (_string_, required) A derived contrast color for primary accent backgrounds.
*   `neutral` (_string_, required) The neutral color.

### SpacingValue

*   `top` (_DimensionValue_)
*   `bottom` (_DimensionValue_)
*   `left` (_DimensionValue_)
*   `right` (_DimensionValue_)

### DimensionValue

*   `value` (_number_, required) The numeric value.
*   `unit` (_string_, required) The unit of measure.  
    Allowed values: `px`, `rem`.