---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16a993ff56c8a2f75b103524fa2d5180f256357ba8a46726ea0275def2b19f13
title: Decision Matrix Lookup Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-bre-decision-matrix-lookup-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-bre-decision-matrix-lookup-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 999c452a31c30779890f9c50252a0501516728ae1513de5c87bea997a6c2c295
products:
  - Industry Solutions
---

# Decision Matrix Lookup Result

Output representation of the individual output of a decision matrix version lookup.

## JSON Example



```nolang
{
  "outputs": [
    {
      "results": [],
      "error": "Input Data is Missing"
    },
    {
      "results": [
        {
          "name": "premium",
          "value": "2400"
        },
        {
          "name": "tax",
          "value": "300"
        }
      ]
    },
    {
      "results": [],
      "error": "There is no output for the given input data"
    }
  ]
}
```

## Properties

| Property Name | Type                                                                                              | Description                                                                              | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `outputs`     | [Decision Matrix Lookup Basic Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-lookup-basic-result.md)[] | List of outputs returned by a decision matrix. An output may contain multiple variables. | Small, 55.0              | 55.0              |
