---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10c38ff63cdeb1289c048530e227ed187e368637500112f3e113660c3d0525bd
title: Decision Matrix Lookup Basic Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-matrix-lookup-basic-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-lookup-basic-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae4475f4fa5ab0c9380c9014806def9663a4db526e1d7f47f419ef951fc453b
products:
  - Industry Solutions
---

# Decision Matrix Lookup Basic Result

Results from a Decision Matrix lookup using a single input.

| Property Name | Type                                                      | Description                                                  | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`       | String                                                    | The message stating the reason for the error.                | Small, 55.0              | 55.0              |
| `results`     | [Variable Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-variable-output.md)[] | The list of outputs for the specified input variable values. | Small, 55.0              | 55.0              |
