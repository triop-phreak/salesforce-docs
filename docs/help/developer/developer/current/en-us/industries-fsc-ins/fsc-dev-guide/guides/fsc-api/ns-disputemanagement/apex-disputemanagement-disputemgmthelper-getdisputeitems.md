---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c3bbf1803f4e67aeac3433fb7a375105100bc56681e39796b402f269c6c6bb7
title: getDisputeItems(caseId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-disputemanagement/apex-disputemanagement-disputemgmthelper-getdisputeitems.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-getdisputeitems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20a23e0aae0dd79ac5d568857ffe300c611bca99c08f381898f29e1040216590
products:
  - Financial Services
---

# `getDisputeItems(caseId)`

Returns disputed transactions related to the specified Case ID. Called by the createDisputeItemMerchAlert, getAlertStatusDetails, getDisputeBatchDetails actions of the call method.

## Signature

`public static Map<String, Object> getDisputeItems(String caseId)`

## Parameters

- _caseId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The ID of the Case related to the disputed transactions.

## Return Value

Type: Map\<String, Object>

Returns the disputed transactions related to the specified Case ID.

## Example

Here is sample output. The keys correspond to DisputeItem object fields.


```nolang
{
  "output": [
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
}

```

