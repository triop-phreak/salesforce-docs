---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2c6bf2ba0544dc548078cd1d34341351017c682d1f718729b829bad199346d1
title: Base64Decode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesBase64Decode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesBase64Decode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 087c2c7be7e755b306d1d6974e6a737c85aa59bca01e20baeaa4722f1ca88bfc
products:
  - Marketing Cloud Engagement
---
# Base64Decode

## Overview

Decodes a Base64 encoded string to a plain text string

### Syntax

Base64Decode(1)

### Function Properties



| Ordinal | Type   |              | Description                     |
| ------- | ------ | ------------ | ------------------------------- |
| **1**   | string | **Required** | Base64 encoded string to decode |

## Example

This sample code takes a Base64 encoded string passed to the function and returns a plain text string.

```
var encoded = 'VGhpcyB3YXMgYSBCYXNlNjQgZW5jb2RlZCBzdHJpbmcu';
var decoded = Base64Decode(encoded); // "This was a Base64 encoded string."
```
