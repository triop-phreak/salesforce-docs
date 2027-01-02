---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 040aed4da41a09faeb863ad03d8511f18f51df4b41bb23cbfe15fdd0cc57ce26
title: Context Service (DELETE, GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-service-runtime.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-service-runtime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2813760c26d3f79db4d0331219a345628563ec5c1ee09f4670307d7909f62eb
products:
  - Industry Solutions
---

# Context Service (DELETE, GET)

Retrieve the context details using a context ID. Delete a context record using a context ID.

## Resource



```nolang
/connect/contexts/${contextId}
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/c4c69a9a-3841-4fc3-a10d-a52779ade3d8
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

DELETE, GET

## Response Body for GET

[Context Info](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-info.md)

## Response Body for DELETE

None.
