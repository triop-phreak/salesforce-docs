---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c17d2ab92f68c095e7dea71d636798f9e5b0af6d68f6629dbb69381af3b2e221
title: Suggestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-suggestio.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-suggestio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0939f439a3ba5c683a06076c6fc1eea769f7f8ae772bc0bfab444a7d8bb63fd
products:
  - Industry Solutions
---

# Suggestion

Output representation of the score improvement suggestions.

| Property Name | Type                                   | Description                                                                           | Filter Group and Version | Available Version |
| ------------- | -------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `columns`     | [Column](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-colum.md)[] | The name and value of model features based on which the scores prediction is derived. | Small, 55.0              | 55.0              |
| `value`       | Double                                 | The value of the score improvement suggestion.                                        | Small, 55.0              | 55.0              |
