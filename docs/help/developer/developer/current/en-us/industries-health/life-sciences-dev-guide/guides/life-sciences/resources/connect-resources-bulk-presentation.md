---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae69b66e3ab74a9dc906453438bf471eb19f65744c7ff0146936ae9acd7b23a
title: Bulk Presentation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-bulk-presentation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-bulk-presentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f7bf6310e61b7fbd5790567ea604626d0f8e6c84fe9ff2167d64bd65bb3b13c
products:
  - Life Sciences
---

# Bulk Presentation (POST)

Create a presentation and its associated content in bulk. You can upload presentation files as PDF, HTML ZIP, or Video ZIP (native MP4), and associate their metadata. The JSON payload includes metadata for both the presentation and each page within the presentation. This metadata can include details such as the presentation name, activation date, and page-level information. The Health Cloud Starter and Life Sciences Commercial Admin Permission Sets are required for accessing this API. To know more, see [Email Template](https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm) and [Intelligent Content](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm).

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

POST

**note:** -   File Input Payload Size:

    -   Overall API Payload Limit: The total request payload limit across APIs is 2 GB. When attaching single or multiple files as binary inputs using fileId, this 2 GB limit applies to the entire combined request payload.
    -   ZIP Presentations: If the cumulative payload of pages in a ZIP presentation exceeds the 2 GB API limit, upload them as individual standalone pages using the PRESENTATION_PAGE contentType.
-   Rate Limits:

    -   Bulk Presentation (POST and PATCH): The rate limit is 200 API calls per org per hour.

## Request Body for POST (PDF Presentation)


```nolang

{
    "contentType": "PRESENTATION_PDF",
    "presentation": {
        "name": "test-presentation-name",
        "id": "test-presentation-id",
        "enableDoubleTapZoom": true,
        "enablePinchZoom": false,
        "playerGesture": "Swipeup",
        "activationDate": "2019-06-03T15:00:00.000Z",
        "deactivationDate": "2019-06-03T15:00:00.000Z"
    },
    "pages": [
        {
            "pageNumber": 1,
            "name": "pres-page-name-testfile13-3pages",
            "speakerNotes": "Review the key clinical results on this page.", // Optional. Include speaker notes on each PDF page.
            "mandatory": false,
            "activationDate": "2019-06-03T15:00:00.000Z",
            "deactivationDate": "2019-06-03T15:00:00.000Z",
            "fileId": "01_binary_part_file"
        }
    ]
}

```

## Request Body for POST (ZIP Presentation)


```nolang

{
    "contentType": "PRESENTATION_ZIP",
    "presentation": {
        "name": "pres-name-testfile1-zip",
        "id": "presentation-id",
        "enableDoubleTapZoom": true,
        "enablePinchZoom": false,
        "playerGesture": "Swipeup",
        "activationDate": "2019-06-03T15:00:00.000Z",
        "deactivationDate": "2019-06-03T15:00:00.000Z",
        "customFields": [
                {
                    "fieldName": "Custom_Text_Field__c",
                    "fieldValue": "custom_field_value_1_string"
                }
            ],
        "topics": ["topic_id_1", "topic_id_2"],
        "sendByEmail": false,
        "publicContentName": "public_content_name",
        "publicContentUrl": "public_content_url"
    },
    "pages": [
        {
            "name": "pres-page-name-testfile1-zip-page1",
            "speakerNotes": "Review the key clinical results on this page.", // Optional. Include one speaker notes value on the ZIP page.
            "mandatory": false,
            "activationDate": "2019-06-03T15:00:00.000Z",
            "deactivationDate": "2019-06-03T15:00:00.000Z",
            "fileId": "01_binary_part_file",
            "id": "page_id_1",
            "isAdditionalContent": false,
            "customFields": [
                {
                    "fieldName": "custom_field_name_1",
                    "fieldValue": "custom_field_value_1_string"
                },
                {
                    "fieldName": "custom_field_name_2",
                    "fieldValue": 45
                },
                {
                    "fieldName": "custom_field_name_3",
                    "fieldValue": true
                }
            ],
            "products": [
                {
                    "productId": "1Kexx0000004C92CAE",
                    "guidanceIds": ["1Kgxx0000004C92CAE"]
                }
            ]
        },
        {
            "name": "isadditionalcontent_pres-page-name-testfile1-zip-page2",
            "speakerNotes": "Summarize the safety information on this page.", // Optional. Include one speaker notes value on the ZIP page.
            "mandatory": false,
            "activationDate": "2019-06-03T15:00:00.000Z",
            "deactivationDate": "2019-06-03T15:00:00.000Z",
            "fileId": "02_binary_part_file",
            "id": "page_id_2",
            "isAdditionalContent": true,
            "customFields": [
                {
                    "fieldName": "custom_field_name_1",
                    "fieldValue": "custom_field_value_1_string"
                },
                {
                    "fieldName": "custom_field_name_2",
                    "fieldValue": 45
                },
                {
                    "fieldName": "custom_field_name_3",
                    "fieldValue": true
                }
            ],
            "products": [
                {
                    "productId": "1Kexx0000004C92CAE",
                    "guidanceIds": ["1Kgxx0000004C92CAE"]
                }
            ]
        }
    ]
}

```

## Request Body for POST (Video ZIP Presentation)

Send this request as multipart/form-data. Include the JSON payload in the `presentationContent` part, and include the video ZIP file in a separate binary part named `01_binary_part_video` (matching the page's `fileId`).


```nolang

{
    "contentType": "PRESENTATION_ZIP",
    "presentation": {
        "name": "pres-name-testfile1-video",
        "id": "presentation-video-id",
        "enableDoubleTapZoom": false,
        "enablePinchZoom": false,
        "activationDate": "2024-06-03T15:00:00.000Z",
        "deactivationDate": "2025-06-03T15:00:00.000Z"
    },
    "pages": [
        {
            "name": "pres-page-name-testfile1-video-page1",
            "mandatory": false,
            "activationDate": "2024-06-03T15:00:00.000Z",
            "fileId": "01_binary_part_video",
            "id": "video_page_id_1"
        }
    ]
}

```

## Request Body for POST (Presentation Page)


```nolang

{
    "contentType": "PRESENTATION_PAGE",
    "pages": [
        {
            "name": "pres-page-name-testfile1-zip-page1",
            "mandatory": false,
            "activationDate": "2019-06-03T15:00:00.000Z",
            "deactivationDate": "2019-06-03T15:00:00.000Z",
            "fileId": "01_binary_part_file",
            "id": "page_id_1",
            "isAdditionalContent": false,
            "customFields": [
                {
                    "fieldName": "custom_field_name_1",
                    "fieldValue": "custom_field_value_1_string"
                },
                {
                    "fieldName": "custom_field_name_2",
                    "fieldValue": 45
                },
                {
                    "fieldName": "custom_field_name_3",
                    "fieldValue": true
                }
            ],
            "products": [
                {
                    "productId": "1Kexx0000004C92CAE",
                    "guidanceIds": ["1Kgxx0000004C92CAE"]
                }
            ]
        }
    ]
}

```

## Properties

|Name|Type|Description|Required|
|----|----|-----------|--------|
|`content​Type`|String|The type of content. Valid values are `PRESENTATION_PDF`, `PRESENTATION_ZIP`, or `PRESENTATION_PAGE`. <br/>Note: When uploading a ZIP presentation (HTML or Video), each page must reference its associated file in the JSON payload. Provide the reference using either **`contentDocumentId`** (ID of an existing Salesforce file) or **`fileId`** (multipart form-data key that points to the file being uploaded in the REST request).|Required|
|`present​ation`|[Object](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation.md)|JSON payload containing presentation metadata. To view all presentation object properties, see [Bulk Presentation Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation.md).|Required only if the `content​Type` is `PRESENTATION_PDF`or `PRESENTATION_ZIP`|
|`pages`|[List\<Object>](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-pages-input.md)|List of presentation pages, each containing its own metadata and file association. Only one page can be provided in the pages input for `PRESENTATION_PAGE`content type. <br/>To view all `pages` object properties, see [Bulk Presentation Pages Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-bulk-presentation-pages-input.md).|Required|

## Response Body for POST

[Create Bulk Presentation Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-content-management-output.md)

