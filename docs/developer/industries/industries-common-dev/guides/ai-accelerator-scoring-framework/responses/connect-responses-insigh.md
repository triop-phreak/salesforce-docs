---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32afdeaf94a6951d49254e735f5694d907c1efc0fe2ca68793ec1a89f182f31f
title: Insight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-insigh.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-insigh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f7c240fe667769c44d5b3ea826087cffbcee8bf74e44c19d32cb60b2d46cbd4
products:
  - Industry Solutions
---

# Insight

Output representation of insights.

| Property Name | Type                                   | Description                                                                           | Filter Group and Version | Available Version |
| ------------- | -------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `columns`     | [Column](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-colum.md)[] | The name and value of model features based on which the scores prediction is derived. | Small, 55.0              | 55.0              |
| `value`       | Double                                 | The insight value that contributed to the score prediction.                           | Small, 55.0              | 55.0              |
