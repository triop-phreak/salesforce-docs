---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f92c7883b6ce0438987cbc84e1e6085bb562d55ec8f6e1d851f1da094ad7098
title: getErrorMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-error-message.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-batch-result-get-error-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e28d222becd9a0ebe581cc17d23eea7851976b97fad02c710b24223dbbd6c09
products:
  - Salesforce Platform
---

# getErrorMessage()

Returns a String that contains an error message.

## Signature

`public String getErrorMessage()`



## Return Value

Type: String

## Usage

The error message doesn’t make a round trip through a Visualforce view state, because exceptions can’t be serialized.

