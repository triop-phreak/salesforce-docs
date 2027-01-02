---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bf7c10787e0ab359451cb7f46fcbd6a534cae0959316d9da752275524e0d8f6
title: CallOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-headers/meta-calloptions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-calloptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bc5c59fc9233e7c11814151ebc4f36ff30f06360c2b8b263b848fc3f4639d7d
products:
  - Salesforce Platform
---

# CallOptions

Specifies the API client identifier.

## Version

This call is available in all API versions.

## Supported Calls

All Metadata API calls.

## Fields

### client

- **Type**: string
- **Description**: A value that identifies an API client.

## Sample Code—Java

To change the API client ID, add the `CallOptions` header to the metadata connection before you perform a call as follows:



```java
metadataConnection.setCallOptions("client ID");
```
