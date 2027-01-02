---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d3fff1654f049c3d27ef3aa06aa53b70ade89e59a1533ec3ded87899b9f7e72
title: List of Contract Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-list-of-contract-actions.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-list-of-contract-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3759125f3f2f39205788b12c8ca8fdc0b636dd4fa05ee5e5f9ce50eb24165e8
products:
  - Salesforce Contracts
---

# List of Contract Actions

Get the list of actions possible for a particular contract.

## Resource


```nolang
/connect/clm/contract/$CONTRACT_ID/contract-actions
```

## Available Version

56.0

## HTTP Methods

GET

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract/${contractId}/contract-actions
```

## Response Body for GET

[Contract Action List Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-contract-action-list-respns.md)

