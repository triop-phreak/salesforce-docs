---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf74d8a1324fce11c0843498c6cfcd08d02a3f72b77b5d7f53b18590778d8e36
title: Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/result-objects/meta-error.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7373b044ac3133c7b05086c4d7b8bd56304124549c762fb27b7b509e5b9976de
products:
  - Salesforce Platform
---

# Error

Represents an error that occurred during a synchronous CRUD (`createMetadata()`, `updateMetadata()`, or `deleteMetadata()`) operation.

## Version

Available in API version 30.0 and later.

## Fields

### extendedErrorDetails

- **Type**: ExtendedErrorDetails
- **Description**: More details about the error, including an extended error code and extra error properties, when available. Reserved for future use. For a description of the ExtendedErrorDetails element, see [ExtendedErrorDetails](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#extended_error_details_topic) in the _SOAP API Developer Guide_.

### fields

- **Type**: string[]
- **Description**: An array containing names of fields that affected the error condition.

### message

- **Type**: string
- **Description**: The error message text.

### statusCode

- **Type**: StatusCode
- **Description**: A status code corresponding to the error. For a description of each StatusCode value, see [StatusCode](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#statuscode_topic) in the _SOAP API Developer Guide_.
