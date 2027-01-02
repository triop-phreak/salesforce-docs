---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45d2c761e9fd9925d22709f90db1d9388dd86d451df2abe0d617600bc6ddf4c8
title: Business Rules Aggregation Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-business-rule-aggregation-results-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-business-rule-aggregation-results-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba7fb56648049ba272c227eedfe07dee7e06decbce3dfda24699ea45d0f3f1c3
products:
  - Industry Solutions
---

# Business Rules Aggregation Results

Output representation of expression set results.

| Property Name | Type                                                            | Description                                              | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------- | -------------------------------------------------------- | ------------------------ | ----------------- |
| `error`       | [Error Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-error-result.md)               | The details of the error.                                | Small, 55.0              | 55.0              |
| `results`     | [Variable Map Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-variable-map-output.md) | The result of the aggregation step in an expression set. | Small, 55.0              | 55.0              |
