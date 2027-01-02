---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba56a2a08614e1c98dad252bbc99019a41c312d457803ecf2c99a3a2053cd446
title: Expression Set (DELETE, GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-expression-set-id-delete-get.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-expression-set-id-delete-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7daf5979f5e6fdb89f3cf61e33493b77313a873e360248916b06d62a839fa2c5
products:
  - Industry Solutions
---

# Expression Set (DELETE, GET)

Read or delete expression set for a specified expression set ID.

## Resource



```nolang
/connect/business-rules/expression-set/${expressionSetId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/business-rules/expression-set/$11Oxx0000006PcLEAU
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

DELETE, GET

## Response Body for GET

[Expression Set Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-expression-set-output.md)

## Response Body for DELETE

None.
