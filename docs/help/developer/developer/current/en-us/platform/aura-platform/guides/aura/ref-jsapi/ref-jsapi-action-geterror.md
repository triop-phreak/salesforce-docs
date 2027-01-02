---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c3da96b62588507ec5ecc9f272f5d5251978e7a1bc65c5485af58352885aa7
title: getError()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-action-geterror.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-geterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90c1f7bc6ad38ad6f3b79675ba5aa8b0f428ac61587b93593dc2494b581be389
products:
  - Salesforce Platform
---

# getError()

Returns an array of error objects for server-side actions only. Each error object has a message field. In any mode except `PROD` mode, each object also has a stack field, which is a list describing the execution stack when the error occurred.

## Signature

`getError()`

## Returns

**Type: `Object[]`** An array of error objects. Each error object has a message field.

