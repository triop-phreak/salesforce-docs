---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf7b37890f3b12008c49ac3e6b7e4ad05c510e9858961f75e7d8d4866b140b8
title: Rule Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-rule-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rule-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 115281aba437bfad562fd2df0a9aefde50ddb5af2626744609f59b70b945577e
products:
  - Industry Solutions
---

# Rule Results

Output representation of the result of executing a single input in an expression set.

| Property Name | Type                                                            | Description                                                                            | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `error`       | [Error Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-error-result.md)               | The details of the error resulting from executing a single input in an expression set. | Small, 55.0              | 55.0              |
| `results`     | [Variable Map Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-variable-map-output.md) | The result of the aggregation step in an expression set.                               | Small, 55.0              | 55.0              |
