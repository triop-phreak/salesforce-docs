---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b4921994ef2dd8de60e4bff12a74dba37c5b2aae3e2a12832cef88f0e1d484
title: Prediction Warning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/responses/connect-responses-prediction-warning.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-warning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fcca62042cbce12693571443ba67edac0e0083207ec6c329ad2a5b20ece621b
products:
  - Industry Solutions
---

# Prediction Warning

Warning for a prediction of a particular record

| Property Name       | Type                                              | Description                                                                                   | Filter Group and Version | Available Version |
| ------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `missingFieldNames` | String[]                                          | List of missing field names.                                                                  | Small, 62.0              | 62.0              |
| `outOfBoundFields`  | [Field Count](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field-count.md)[] | Fields whose values fall outside the expected or trained data range for the prediction model. | Small, 62.0              | 62.0              |
