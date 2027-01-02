---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9955aaa618edfb8ddc24489b17b425037f507b7cc3fbbb3536f83760862de217
title: Care Plan Definitions (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-get-care-plan-definitions.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-get-care-plan-definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd3252c945194ee0b94773e244afee93df4297004e44a13e17b096eb7b3d9704
products:
  - Public Sector
---

# Care Plan Definitions (GET)

Retrieve details about a specified definition record that is related to goal definition and the benefits of a care plan.

## Resource


```nolang
/connect/careplan/definitions/${definitionId}
```

## Resource Example

**note:** You can either specify the benefit ID or goal definition ID.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/​connect/careplan/definitions/0jiRM00000000JwYAI
```

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Care Plan Definition Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-care-plan-definition-output.md)

