---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 395bda851052afbfca7024c345bc30e7d4ce1fceb45a0cf11f4393166aae2313
title: SessionHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-headers/meta-sessionheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-sessionheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebf8e4fe6fa912797a0713b96e7dcf08c3b0311f377be316d8ef6dba164dab51
products:
  - Salesforce Platform
---

# SessionHeader

Specifies the session ID that the login call returns. This session ID is used to authenticate all subsequent Metadata API calls.

## Version

This header is available in all API versions.

## Supported Calls

All Metadata API calls.

## Fields

### sessionId

- **Type**: string
- **Description**: The session ID that the login call returns.

## Sample Code—Java

Add the `SessionHeader` to the metadata connection before you perform a call as follows:



```java
metadataConnection.setSessionHeader("<session_ID>");
```
