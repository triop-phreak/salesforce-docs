---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a761c8b5ef4b22d50662b010d826df8b66085f481c9b5e4632636515e312c661
title: Marketing App Extensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/extensibility/marketing-app-extensions.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/marketing-app-extensions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fbab9cfa52d3088bdb22ab0b7c36865b8bed052ce4ffc08b1b4b8d7a0c21037
products:
  - Marketing Cloud Account Engagement
---
# Marketing App Extensions

Set up the metadata for extensions and activity types.

## Endpoints and Parameters

Use these endpoints to set up an extension.

| Endpoint                          | Description                                                                                                                      |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `MarketingAppExtension`           | The metadata that defines the third-party application.                                                                           |
| `MarketingAppExtensionAssignment` | The relationship between the extension and a business unit. This object determines which business unit to pass data to and from. |
| `PardotTenant`                    | The metadata for the business unit. Use this endpoint to identify when you create a MarketingAppExtensionAssignment.             |

## Create the Marketing App Extension

Set up an extension to represent a third-party app. In this example, we set up a webinar extension and assign it to the HappyHomeTX business unit.

1. Authenticate to the Salesforce API.
2. Make a request to create an extension for a webinar service and set IsActive to true. We recommend naming it after the service to make it easy to recognize the source. Here is an example request.

```
POST /services/data/v55.0/tooling/objects/MarketingAppExtension HTTP/1.1
Host: YOUR_DOMAIN
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
Cookie: YOUR_COOKIE_ID CookieConsentPolicy=0:0
Content-Length: 123

{
  "DeveloperName": "VidYard",
  "MasterLabel": "VidYard",
  "Description": "Extension for Webinar",
  "IsActive": "true"
}
```

Response:

```
{
  "id": "01987654321098MAA",
  "success": true,
  "errors": [],
  "warnings": [],
  "infos": []
}
```

## Assign the Extension to a Business Unit

Next, assign the extension to the business unit you want to pass data to or from. This step is required even if you have only one business unit.

1. Use query to find your PardotTenant ID. This value is your business unit ID. You can also find this ID in Setup under Business Unit Setup.

```
GET /services/data/v55.0/tooling/query?q=select+id,PardotTenantName+from+PardotTenant HTTP/1.1
Host: YOUR_DOMAIN
Authorization: Bearer YOUR_ACCESS_TOKEN
Cookie: YOUR_COOKIE_ID CookieConsentPolicy=0:0
```

The response includes IDs for all of the business units in your accounts.

```json
{
  "size": 3,
  "totalSize": 3,
  "done": true,
  "queryLocator": null,
  "entityTypeName": "PardotTenant",
  "records": [
    {
      "attributes": {
        "type": "PardotTenant",
        "url": "/services/data/v55.0/tooling/objects/PardotTenant/01234567890123KAM"
      },
      "Id": "01234567890123KAM",
      "PardotTenantName": "HappyHomeCA"
    },
    {
      "attributes": {
        "type": "PardotTenant",
        "url": "/services/data/v55.0/tooling/objects/PardotTenant/01234567890123KAP"
      },
      "Id": "01234567890123KAP",
      "PardotTenantName": "HappyHomeTX"
    },
    {
      "attributes": {
        "type": "PardotTenant",
        "url": "/services/data/v55.0/tooling/objects/PardotTenant/01234567890123KAE"
      },
      "Id": "01234567890123KAE",
      "PardotTenantName": "HappyHomePA"
    }
  ]
}
```

2. To assign the extension, send a POST request to the `/tooling/objects/MarketingAppExtAssignment` endpoint. In the request body, include the tenant ID as the value of the `ParentId` property, and the app ID as the value of the `MarketingAppExtensionId` property.

```
POST /services/data/v55.0/tooling/objects/MarketingAppExtAssignment HTTP/1.1
Host: YOUR_DOMAIN
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
Cookie: YOUR_COOKIE_ID CookieConsentPolicy=0:0
Content-Length: 84
{
  "ParentId": "01234567890123KAM",
  "MarketingAppExtensionId" : "01987654321098MAA"
}
```

A successful request returns a `201 Created` response.
