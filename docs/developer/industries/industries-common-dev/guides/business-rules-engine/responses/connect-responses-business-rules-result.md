---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c09a49c45bea7a28866eb37909f1d90bfa96c0c6edec16bb5cd331b205e99ec8
title: Business Rules Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-business-rules-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-business-rules-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f22cc40f42ef023d0b0feac3368eeef3dea90ea07a2e5abf2f19d6f80068744
products:
  - Industry Solutions
---

# Business Rules Results

Output representation of executing an expression set.

## JSON Example



```nolang
{
  "outputs": [
    {
      "result": {
        "Premium": "1200",
        "Tax": "100"
      },
      "variables": {
        "age": "25",
        "state": "CA"
      },
      "error": {
        "stepId": "<stepId>",
        "errorMessage": "The rule is missing inputs: ['var1', 'var2'] and 3 more steps have 5 error"
      }
    },
    {
      "result": {
        "Premium": "2400",
        "Tax": "300"
      }
    },
    {
      "result": {
        "Premium": "500",
        "Tax": "25"
      }
    }
  ],
  "aggregationResults": {
    "result": {
      "TotalPremium": "4100",
      "TotalTax": "425"
    },
    "error": {
      "stepId": "<stepId>",
      "errorMessage": "The rule is missing inputs: ['var1', 'var2'] and 3 more steps have 5 error"
    }
  }
}
```

## Properties

| Property Name        | Type                                                                                                      | Description                                              | Filter Group and Version | Available Version |
| -------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------ | ----------------- |
| `aggregationResults` | [Business Rule Aggregation Results Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-business-rule-aggregation-results-output.md) | The result of the aggregation step in an expression set. | Small, 55.0              | 55.0              |
| `outputs`            | [Rule Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rule-result.md)[]                                                         | List of outputs returned by an expression set.           | Small, 55.0              | 55.0              |
