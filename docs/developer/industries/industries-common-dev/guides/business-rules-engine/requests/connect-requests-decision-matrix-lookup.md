---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 728519134a8b752a0763c962ddbc0083c0c455b97c812c334a2f62f944a047a5
title: Decision Matrix Lookup Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-matrix-lookup.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fef239ea3c52012f0fffd8f565c2a02a876b6a558d97d0a8965b2f50e999087
products:
  - Industry Solutions
---

# Decision Matrix Lookup Input

Input representation of the input for a decision matrix lookup.

## JSON Example



```nolang
{
  "inputs": [
    {
      "input": [
        {
          "name": "Premium",
          "value": "2400"
        }
      ]
    },
    {
      "input": [
        {
          "name": "Tenure",
          "value": "10"
        }
      ]
    }
  ],
  "options": {
    "effectiveDate": "2022-12-03T10:15:30Z"
  }
}
```

## Properties

| Name      | Type                                                                         | Description                                                                          | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `inputs`  | [Decision Matrix Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-input.md)           | List of inputs passed to a decision matrix. An input may contain multiple variables. | Required             | 55.0              |
| `options` | [Decision Matrix Options Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-options.md) | The lookup options for a decision matrix.                                            | Optional             | 55.0              |

Here, `Premium` and `Tenure` are column headers in the matrix, and `2400` and `10` are values of a cell in the column.
