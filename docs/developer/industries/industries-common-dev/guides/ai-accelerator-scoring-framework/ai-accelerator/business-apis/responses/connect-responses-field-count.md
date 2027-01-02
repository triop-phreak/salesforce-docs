---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 202761a6a1ad6d4450fdcaef65be4296fbd61d162dd6eec869ec1de78bda7b69
title: Field Count
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/responses/connect-responses-field-count.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-field-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57a62a0c1d82be42ab444f5b971d6c34c3b0b465e38bc90830e3709568a66e55
products:
  - Industry Solutions
---

# Field Count

Details of fields whose values fall outside the expected or trained data range for the prediction model.

| Property Name | Type    | Description                         | Filter Group and Version | Available Version |
| ------------- | ------- | ----------------------------------- | ------------------------ | ----------------- |
| `count`       | Integer | Number of times the values occured. | Small, 62.0              | 62.0              |
| `fieldValue`  | String  | Out of bound field value.           | Small, 62.0              | 62.0              |
