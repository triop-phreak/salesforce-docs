---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53f3e842332e615f8ff35175d278088ec25641d4b06e2d723073f49b4736f641
title: Content - Brand Settings (Connect API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-next-brand-settings.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-brand-settings
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3028d672ca5b600eed05e61d583d68adc88ce0dcbd4c597541c73999decb20b0
products:
  - Marketing Cloud Next
---
Content - Brand Settings (Connect API)

# Content - Brand Settings (Connect API)

Configure brand settings in Marketing Cloud Next by using the Connect API. Brand settings define the default brand configurations for a workspace.

This table lists the use cases that REST API supports for brand settings.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| [Create brand settings](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-brand-settings?meta=createBrandSettings) | POST | /services/data/{apiVersion}/connect/cms/contents |

### API Structure

Brand settings content uses this request structure:

```json
{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__brandSettings",
  "contentBody": {
    "sfdc_cms:title": "Brand Settings",
    "defaultBrand": "MCO4ABG4D3ZJCT5NXZLI44WYOM4U"
  }
}
```

### Content Body Overview

The `contentBody` property includes content related to the brand settings.

| Property | Description |
| --- | --- |
| `defaultBrand` | The content key for the default brand. |
| `sfdc_cms:title` | The name of the brand settings. |

**Version:** 1.0.0

## Servers

*   `https://{subdomain}.my.salesforce.com`
    *   `subdomain (default (no default)) The unique API subdomain for your Salesforce org.`

## Tags

### Brand Settings

Operations for managing brand settings

## Operations

### POST Create content to define brand settings.

`POST /services/data/{apiVersion}/connect/cms/contents`

Operation ID: `createBrandSettings`. Tags: Brand Settings.

#### Parameters

*   `apiVersion` (path, string, required) The API version.  
    Default: `v68.0`.

#### Request body (required)

Media type: `application/json`. Schema: `BrandSettingsRequest`.

_Example: basicSettings_ Basic brand settings

```
{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__brandSettings",
  "contentBody": {
    "sfdc_cms:title": "Workspace Brand Settings",
    "sfdc_cms:description": "Default brand configuration for workspace",
    "defaultBrand": "MCO4ABG4D3ZJCT5NXZLI44WYOM4U"
  }
}
```

#### Responses

*   **201** Brand settings created successfully
*   **400** Invalid request body
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example: missingTitle_ Missing title field
    
    ```
    {
      "error": "VALIDATION_ERROR",
      "message": "Required field 'sfdc_cms:title' is missing",
      "details": [
        {
          "field": "contentBody.sfdc_cms:title",
          "message": "This field is required"
        }
      ]
    }
    ```
    
    _Example: invalidBrandReference_ Invalid brand reference
    
    ```
    {
      "error": "VALIDATION_ERROR",
      "message": "Invalid brand content reference",
      "details": [
        {
          "field": "contentBody.defaultBrand",
          "message": "Referenced brand content does not exist"
        }
      ]
    }
    ```
    
*   **401** Unauthorized
    
    Media type: `application/json`. Schema: `Error`.
    
    _Example_
    
    ```
    {
      "error": "UNAUTHORIZED",
      "message": "Authentication credentials are missing or invalid"
    }
    ```
    

## Schemas

### BrandSettingsRequest

*   `contentSpaceOrFolderId` (_string_, required)  
    Example: `0Zuxx00000003M5CAI`.
*   `contentType` (_string_, required)  
    Allowed values: `sfdc_cms__brandSettings`. Example: `sfdc_cms__brandSettings`.
*   `contentBody` (_BrandSettingsBody_, required)

### Error

*   `error` (_string_) The error code or type.
*   `message` (_string_) A human-readable error message.

### BrandSettingsBody

*   `sfdc_cms:title` (_string_) The title of the brand settings.  
    Example: `Workspace Brand Settings`.
*   `sfdc_cms:description` (_string_) A description that helps identify the brand settings.  
    Example: `Default brand configuration for workspace`.
*   `defaultBrand` (_string_) The content key for the default brand.  
    Example: `MCO4ABG4D3ZJCT5NXZLI44WYOM4U`.