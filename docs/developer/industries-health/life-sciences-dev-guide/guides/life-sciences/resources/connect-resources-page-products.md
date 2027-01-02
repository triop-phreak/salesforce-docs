---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eead4b8ef19b832c1e85c7839d78f0985fdd024f5cad2d39df02e27e3c3b87de
title: Presentation Page Product (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-page-products.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-page-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293af3e2988a7c68439554d09789072146c788049e1be532994dcdd9dbe5bd58
products:
  - Life Sciences
---

# Presentation Page Product (POST, PATCH)

Create or update (delete) product and guidance associations for a presentation page. The Health Cloud Starter and Life Sciences Commercial Admin Permission Sets are required for accessing this API. To know more, see [Email Template](https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm) and [Intelligent Content](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm).

## Resource


```nolang
/connect/life-sciences/commercial/page/products
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/page/products
```

## Available Version

65.0

## HTTP Methods

POST, PATCH

## Request Body for POST or PATCH

**note:** -   File Input Payload Size:

    -   Overall API Payload Limit: The total request payload limit across APIs is 2 GB. When attaching single or multiple files as binary inputs using fileId, this 2 GB limit applies to the entire combined request payload.
    -   ZIP Presentations: If the cumulative payload of pages in a ZIP presentation exceeds the 2 GB API limit, upload them as individual standalone pages using the PRESENTATION_PAGE contentType.
-   Rate Limits:

    -   Bulk Presentation (POST and PATCH): The rate limit is 200 API calls per org per hour.


```nolang

    {
      "id": "string",
      "products": [
        {
          "productId": "1Kexx000000409xxAE",
          "guidanceIds": [
            "a0Fc0000007I5l6EAC", "Guidance_2_ext_id"
          ]
        }
      ]
    }

```

|Name|Type|Description|Required|
|----|----|-----------|--------|
|`id`|String|ID of the presentation page.|Required, if an existing page record needs to be updated for `PRESENTATION_ZIP` and `PRESENTATION_PAGE` content types.|
|`pageNumber`|Integer|Page number for the presentation page. This value must be unique and within the range of 1 to 200.|Required for `PRESENTATION_PDF` content type.|
|`products`|[List\<Object>](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-page-products-array-input.md)|Array of objects containing the product ID and guidance ID mapping. <br/>To view all `products` object properties, see [Page Products Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-page-products-array-input.md).|Required|

## Response Body for POST

[Presentation Page Product Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-presentation-page-products-output.md)

