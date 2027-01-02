---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1765b597a57f31abe3819c4411d1e7287ead2d855ad6d6efffe7915b13e8b561
title: Base64Encode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesBase64Encode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesBase64Encode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1f03fcb6d61499e65fc532f0312572284d9f53135698a0ef7fdaec3fba31abb
products:
  - Marketing Cloud Engagement
---
# Base64Encode

## Overview

Encodes plain text to a Base64 encoded string

### Syntax

Base64encode(1)

### Function Properties



| Ordinal | Type   |              | Description    |
| ------- | ------ | ------------ | -------------- |
| **1**   | string | **Required** | Text to encode |

## Example

This sample code performs a Base64 encoding on a plain text string:

```
var decoded = 'Convert to Base64';
var encoded = Base64Encode(decoded); // "Q29udmVydCB0byBCYXNlNjQ="
```
