---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5027ebeb51f7b3651522a1f3a60cc74cc2943be179f091afbf77c5abb5f91489
title: Ethoca Alert Callback Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-ethoca-alert-callback-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-ethoca-alert-callback-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 649406d8d5580ff9153a174a71d8cc1ccadb8f2fcfa8eaa114b4cc86d32761bc
products:
  - Financial Services
---

# Ethoca Alert Callback Input

Ethoca alert input payload for transaction dispute management.

## JSON Example


```nolang
{
  "ethocaInputPayload": {
    "events": [
      {
        "id": "3a375ce5-5e1d-40a7-97b5-1514a0876364",
        "eventType": "Batch Processed",
        "resourceLink": {
          "resource": "https://www.ethocaweb.com/ethoca-rest/rest/api/v1/transactions/batch/3a375ce5-5e1d-40a7-97b5-1514a0876364"
        }
      },
      {
        "id": "3a375ce5-5e1d-40a7-97b5-1514a0876365",
        "eventType": "Batch Processed",
        "resourceLink": {
          "resource": "https://www.ethocaweb.com/ethoca-rest/rest/api/v1/transactions/batch/3a375ce5-5e1d-40a7-97b5-1514a0876365"
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`ethocaInput​Payload`|[Ethoca Event](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-ethoca-event.md)[]|Ethoca event input payload.|Required|60.0|

