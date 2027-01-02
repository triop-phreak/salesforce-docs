---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58e53576ba96f7b870b503eaffba750a3f0ca01fd5cebb0c34f115bb187028af
title: Decision Matrix Lookup (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-bre-decision-matrix.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-decision-matrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1255ce93dd56f2630f71fd0a1b6b272e452f3a0c823dd9d101ffe4124cfc51ee
products:
  - Industry Solutions
---

# Decision Matrix Lookup (POST)

Performs a lookup on decision matrix rows based on the input values provided, and returns the row’s output.

## Resource



```nolang
/connect/business-rules/decision-matrices/${matrixName}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/business-rules/decision-matrices/InsurancePremium
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name      | Type                                                                                        | Description                                                                          | Required or Optional | Available Version |
| --------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `inputs`  | [Decision Matrix Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-decision-matrix-input.md)           | List of inputs passed to a decision matrix. An input may contain multiple variables. | Required             | 55.0              |
| `options` | [Decision Matrix Options Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-decision-matrix-options.md) | The lookup options for a decision matrix.                                            | Optional             | 55.0              |
