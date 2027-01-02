---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4c745b64e379c5f8381f1477ac3020f2799db6c813a0f46ae5da8478272e53b
title: Complete File Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-complete-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-complete-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fbe44b5b2d2cb860e3582bd4be5364d6457dd7113310ca1c0685d71648f002
products:
  - Public Sector
---

# Complete File Upload

This API sends a request to upload the files.

## Resource

`/services/data/v65.0/connectcontent-hub-upload/repositories/{repositoryId}/files/complete-upload`

-   _repositoryId_: It refers to the external repository.

## Available Version

65.0 and later

## HTTP Methods

POST

## Format

JSON

## Response Body for POST

[Content Hub File Upload Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-content-hub-file-upload.md)

