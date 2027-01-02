---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23417fddee7f00fa5990db8935eab3e15556ea1c5cdbb1523807fd1c52cc2d8a
title: Census Bulk Upload Status (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-census-bulk-upload-status.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-census-bulk-upload-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d818c3445ef6826c173fa8460dbcb80f0935274d831463b46ecba032451d4c19
products:
  - Health
---

# Census Bulk Upload Status (GET)

Retrieves the processing status of a census bulk upload request.

## Resource


```nolang
/connect/health/digital-health-insurance/census-bulk-upload-status
```

## Available Version

67.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`request​Id`|String|The ID of the bulk upload request to check.|Required|

## Response Body for GET

[Census Bulk Upload Status Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-census-bulk-upload-status-output.md)

