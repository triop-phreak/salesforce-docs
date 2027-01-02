---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8310f31a1f57a4d7f41637824b50ff822a5150ce0d31d5073646432581a17a63
title: Account Manual Alignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-customer-manual-alignment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-customer-manual-alignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebafce99418ddb42f5aeb74aaab61bbfc0ea4944afb6b5de738b28f6f44800ba
products:
  - Life Sciences
---

# Account Manual Alignment

Manually align an account to a territory in the Life Sciences package to create a Provider Account Territory Info record.

## Resource


```nolang
/connect/life-sciences/commercial/customer-manual-alignment
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


```nolang

                           {
  "territoryId": "territoryId",
  "accountId": "accountId"
}
```

|Name|Type|Description|Required|
|----|----|-----------|--------|
|`account​Id`|String|Account to be aligned to the territory.|Required|
|`territory​Id`|String|ID of the territory to which account is aligned.|Required|

## Response Body for POST

[Account Manual ​Alignment Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-customer-manual-alignment-output-representation.md)

