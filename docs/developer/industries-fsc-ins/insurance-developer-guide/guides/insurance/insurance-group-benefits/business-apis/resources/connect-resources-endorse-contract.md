---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1414143c6e6fde0d79f52fe6c46e73cce685c8db35b3cf408c1150a84dfedff8
title: Endorse Contract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-endorse-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-endorse-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 224a60b4378315e6698ef9aadd1cb25a8e25c75a3c584e286fd707316d3531c4
products:
  - Insurance
---

# Endorse Contract (POST)

Create an endorsed contract version from a quote for mid-term adjustments. This API shortens the existing contract, creates a new version of the contract and contract group plan records along with their associated attributes based on the finalized endorsement quote, and links both versions.

## Resource


```nolang
/connect/insurance/contracts/actions/endorse
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/actions/endorse
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Contract Endorse Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-contract-endorse-input.md)

## Response Body for POST

[Contract Endorsement Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-contract-endorse.md)

