---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d62c0e0d13106e9484a2d7ae39385f3d25ee50b61cea5a80aed6164891d1ef9a
title: Bulk Presentation (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-bulk-presentation-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-bulk-presentation-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ee9aad5f581c77127cb13f29114e1b31d5e114f8a159d9b7ab5fa3a8a96c4d
products:
  - Life Sciences
---

# Bulk Presentation (PATCH)

Update a presentation and its associated content in bulk. You can upload presentation files as PDF, HTML ZIP, or Video ZIP (native MP4), and update their associated metadata. The Health Cloud Starter and Life Sciences Commercial Admin Permission Sets are required for accessing this API. To know more, see [Email Template](https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm) and [Intelligent Content](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm).

## Resource


```nolang
/connect/life-sciences/commercial/bulk-presentation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/bulk-presentation
```

## Available Version

65.0

## HTTP Methods

PATCH

**note:** -   File Input Payload Size:

    -   Overall API Payload Limit: The total request payload limit across APIs is 2 GB. When attaching single or multiple files as binary inputs using fileId, this 2 GB limit applies to the entire combined request payload.
    -   ZIP Presentations: If the cumulative payload of pages in a ZIP presentation exceeds the 2 GB API limit, upload them as individual standalone pages using the PRESENTATION_PAGE contentType.
-   Rate Limits:

    -   Bulk Presentation (POST and PATCH): The rate limit is 200 API calls per org per hour.

## Request Body for PATCH


```nolang

  {
  "contentType": "PRESENTATION_ZIP", // Valid values: PRESENTATION_PDF, PRESENTATION_ZIP, or PRESENTATION_PAGE. 
  
  // Required for PDF or ZIP content types. Not required for PRESENTATION_PAGE. 
  "presentation": {
    "name": "demo-presentation-name", 
    "id": "demo-presentation-id", 
    "enableDoubleTapZoom": true, 
    "enablePinchZoom": false, 
    "playerGesture": "Swipeup", 
    "activationDate": "2019-06-03T15:00:00.000Z", 
    "deactivationDate": "2019-06-03T15:00:00.000Z", 
    
    // These fields are only valid for PRESENTATION_ZIP. 
    "topics": [
      "topic_id_1",
      "topic_id_2"
    ],
    "sendByEmail": false,
    "publicContentName": "public_content_name",
    "publicContentUrl": "public_content_url",
    
    "customFields": [
      {
        "fieldName": "Custom_Text_Field__c",
        "fieldValue": "custom_field_value_1_string"
      }
    ]
  },
  
  // Only one page can be provided for PRESENTATION_PAGE. 
  "pages": [
    {
      // Required only for PRESENTATION_PDF. Must be 1 for the file page, and incremented for subsequent PDF pages. Not required for ZIP/PAGE. 
      "pageNumber": 1, 
      "name": "demo-presentation-page1", 
      "speakerNotes": "Review the key clinical results on this page.", // Optional. For a PDF, include notes on each page. For a ZIP, include one value on the page.
      "mandatory": false, 
      "activationDate": "2019-06-03T15:00:00.000Z",
      "deactivationDate": "2019-06-03T15:00:00.000Z",
      
      /* File input (contentDocumentId or fileId) is ONLY required if you are UPDATING the content of the presentation.
         - For PDF: File input is ONLY provided on the page where pageNumber is 1. Omit fileId/contentDocumentId if only updating metadata.
         - For HTML ZIP, Video ZIP, or PAGE: File input is required for ALL pages if their binary content is changing.
      */
      "contentDocumentId": "069xx0000004gbkAAA", 
      //"fileId": "file1-key", /* Use contentDocumentId OR fileId, but not both. */
      
      "id": "demo-page-id-1", // Required for ZIP/PAGE. Omit for PRESENTATION_PDF. 
      "isAdditionalContent": false, // Required for ZIP/PAGE. Omit for PRESENTATION_PDF. 
      
      "customFields": [
        {
          "fieldName": "custom_field_name_1",
          "fieldValue": 45
        }
      ],
      "products": [
        {
          "productId": "1Kexx0000004C92CAE",
          "guidanceIds": [
            "1Kgxx0000004C92CAE"
          ]
        }
      ]
    },
    {
      /* Second page example. */
      //"pageNumber": 2, /* Must be included for a second page if contentType is PRESENTATION_PDF. */
      "name": "demo-presentation-page2",
      "speakerNotes": "Summarize the safety information on this page.", // Optional. For a PDF, include notes on each page. For a ZIP, include one value on the page.
      "mandatory": false,
      "activationDate": "2019-06-03T15:00:00.000Z",
      "deactivationDate": "2019-06-03T15:00:00.000Z",
      
      // File input is required here for HTML ZIP, Video ZIP, or PAGE if the binary content is changing. Not required for PDF. 
      "contentDocumentId": "069xx0000004gbcAAB", 
      
      "id": "demo-page-id-2", // Required for ZIP/PAGE. 
      "isAdditionalContent": false, // Required for ZIP/PAGE. 
      
      "customFields": [
        {
          "fieldName": "custom_field_name_1",
          "fieldValue": "custom_field_value_1"
        }
      ],
      "products": [
        {
          "productId": "1Kexx0000004C92CAE",
          "guidanceIds": [
            "1Kgxx0000004C92CAE"
          ]
        }
      ]
    }
  ]
}

```

**Properties**

|Name|Type|Description|Required|
|----|----|-----------|--------|
|`content​Type`|String|The type of content. Possible values are: <ul><li>`PRESENTATION_PDF`</li><li>`PRESENTATION_ZIP` (Use this for both HTML ZIPs and Video ZIPs containing native MP4s)</li><li>`PRESENTATION_PAGE`</li></ul>|Required|
|`present​ation`|[Object](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-input-patch.md)|JSON payload containing presentation metadata. To view all presentation object properties, see [Bulk Presentation Update Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-input-patch.md).|Required only if the `content​Type` is `PRESENTATION_PDF`or `PRESENTATION_ZIP`|
|`pages`|[List\<Object>](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-pages-input-patch.md)|List of presentation pages, each containing its own metadata and file association. Only one page can be provided in the pages input for `PRESENTATION_PAGE`content type.<br/>To view all `pages` object properties, see [Bulk Presentation Pages Update Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-pages-input-patch.md).|Optional|

## Response Body for PATCH

[Update Bulk Presentation Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-content-management-output.md)

