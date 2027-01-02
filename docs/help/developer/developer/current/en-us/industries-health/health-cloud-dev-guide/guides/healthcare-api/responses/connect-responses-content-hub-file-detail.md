---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 564f0d12a112286a888b54ace98a0550e7bd99fadefa43a004bad047cbb10c93
title: Content Hub File Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-content-hub-file-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-file-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81be0a8fd58d8c2626ca5001657858bf9e55c614df400d1cdf2ef110ac7134a6
products:
  - Health
---

# Content Hub File Detail

Full representation details for a Content Hub file.

## JSON example


```nolang
{
  "externalId": "case1.pdf",
  "fileExtension": "pdf",
  "mimeType": "application/pdf",
  "name": "case1.pdf",
  "presignedUrl": "https://acme.s3.us-east-2.amazonaws.com/case1.pdf?response-content-disposition=inline&X-Amz-...",
  "title": "case1"
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`externalId`|String|Durable identifier of the file in the external data source.|
|`fileExtension`|String|File extension without a leading dot.|
|`mimeType`|String|MIME type of the file content.|
|`name`|String|File name.|
|`presignedUrl`|String|Temporary presigned URL for inline document preview.|
|`title`|String|Title of the file.|

