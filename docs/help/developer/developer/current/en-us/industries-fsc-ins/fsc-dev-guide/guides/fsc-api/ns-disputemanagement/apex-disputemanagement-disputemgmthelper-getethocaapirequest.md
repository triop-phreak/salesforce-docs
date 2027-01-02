---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98baa20b88f581ea8cb8b8c9baa1ba4dcae11b824fa07b85eed4071d70965403
title: getEthocaAPIRequest(disputeItems, disputeType, namedCredential)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-disputemanagement/apex-disputemanagement-disputemgmthelper-getethocaapirequest.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-getethocaapirequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0746b58bbb888c96e59447896dba6d54a8b0f1f5a08c45fe728c8c8bf904909b
products:
  - Financial Services
---

# `getEthocaAPIRequest(disputeItems, disputeType, namedCredential)`

Prepares the payload used in the dispute flow and sends it to the integration provider, retrying if necessary.

## Signature

`public static HttpRequest getEthocaAPIRequest(List<DisputeItem> disputeItems, String disputeType, String namedCredential)`

## Parameters

### disputeItems

Type: List\<DisputeItem>

Disputed transaction data in the following JSON format:


```nolang
[
  {
    "transaction_date": "2023-01-01",
    "transaction_identifier": "1",
    "transaction_amount": 213.1,
    "transaction_description": "t1"
  },
  {
    "transaction_date": "2023-01-01",
    "transaction_identifier": "2",
    "transaction_amount": 150.94,
    "transaction_description": "t2"
  }
]

```

The keys correspond to DisputeItem object fields.

### disputeType

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

A value of the Dispute object’s DisputeType picklist field:

-   Processing Error
-   Consumer Dispute
-   Fraud

### namedCredential

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

The named credential for accessing the integration provider.

## Return Value

Type: [HttpRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_restful_http_httprequest.htm)

Returns an HttpRequest that includes the disputed transaction data and sends it to the integration provider, retrying if necessary.

