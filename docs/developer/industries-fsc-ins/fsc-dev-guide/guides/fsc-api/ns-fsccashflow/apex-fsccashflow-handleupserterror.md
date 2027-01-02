---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8be617929393c6b975389e5968f613aedd48e3b603271740b418a2b6787ad30b
title: HandleUpsertError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-handleupserterror.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-handleupserterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 317c9b22d882e40a2f22abb20e6bb7ea2e9fd40753232f33b3976ce390c309e4
products:
  - Financial Services
---

# `HandleUpsertError`

Helper method that constructs the error response for upsert of a partyIncome or partyExpense record.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns a list of errors encountered while upserting the record in the database.

## Examples

Input and output JSON example of the action are as follows.

Input format:


```json
[
    {
        "Name": "PI-0000000003",
        "UsageType": "CashFlow",
        "IncomeFrequency": "Monthly",
        "IncomeType": "Salary",
        "Id": "2m3SG000007dkxxYAA",
        "IncomeAmount": 999.99,
        "PartyId": "001SG000004TCxxYAG",
        "IncomeStatus": "Active",
        "StartDate": "2024-01-29T08:00:00.000Z"
    }
]
```

Output format:


```json
[ { "UpsertError“: "Invalid Id“ } ]
```

