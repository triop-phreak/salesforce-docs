---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79da2b2d54894fa56babd58ef4f7012d215978cbc8f5a5bf55c4835786b0f3a0
title: Dispute Management Ethoca Alert Callback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-dispute-mgmt-ethoca-alert.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-dispute-mgmt-ethoca-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 454b204e25ae88ea1d024c72c4781dde4c2ba50bc84ac1d453cac589cb924988
products:
  - Financial Services
---

# Dispute Management Ethoca Alert Callback

Send an Ethoca alert callback for transaction dispute management.

## Resource


```nolang
/connect/dispute-management/third-party/ethoca/alert-callback
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST


[Ethoca Alert Callback Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-ethoca-alert-callback-input.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`dispute​Management​RequestData`|Object|Top-level parameter for dispute management request data.|Required|60.0|

## Response Body for POST

[Ethoca Alert Callback Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-ethoca-alert-callback-output.md)

