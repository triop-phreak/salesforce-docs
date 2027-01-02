---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb4cee032691968f5c0fb0c1bd25d342ef344a07e45ba0aa396e710dc846c356
title: Feature Extraction Parameters Map Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/requests/connect-requests-feature-extraction-parameters-map-value.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-feature-extraction-parameters-map-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d948f9174bb9a714e9d688e9d8d5ad4cc23fd8f56f81511c8546be42981d9533
products:
  - Industry Solutions
---

# Feature Extraction Parameters Map Value

Wrapper object containing the parameters for feature extraction. This value can be null if no parameters are provided.

## JSON Example



```nolang

  "featureExtractionParameters": [
    {
      "featureExtractionParametersMapValue": {
        "recordId": "01tx00000006j2DAAQ1"
      }
    }
  ]
```

## Properties

| Name                                  | Type   | Description                                                                                                          | Required or Optional | Available Version |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `featureExtractionParametersMapValue` | Object | Wrapper object that consists of the parameters for feature extraction. It can be null if no parameters are provided. | Required             | 55.0              |
