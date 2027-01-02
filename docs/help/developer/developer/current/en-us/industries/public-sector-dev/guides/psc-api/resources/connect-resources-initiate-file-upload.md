---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42ef268517d803a49da7aac9b2fa647ebd9730bc23a219dd6274b3b159c1c052
title: Initiate File Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-initiate-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-initiate-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea8247620d9f566d45d5f0d195c4eca2baf59fb5b32ca6e7226b28ab5270edee
products:
  - Public Sector
---

# Initiate File Upload

This API sends a request to initiate a multi-part upload. It returns a response with an upload ID, which is a unique identifier for the multi-part upload. This identifier is optional for single part upload.

## Resource

`/services/data/v65.0/connect/content-hub-upload/repositories/files/initiate-upload`

## Available Version

65.0 and later

## HTTP Methods

POST

## Format

JSON

## Response Body for POST

[Content Hub External Upload Request Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-content-hub-external-upload-request.md)

