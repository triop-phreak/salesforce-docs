---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3c65267b4332822da739a8daf67f8ead5c6a376b1f99ddcef03927f4dd86666
title: Rejected Merge Request Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-response-rejected-merge-request-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-response-rejected-merge-request-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 523e04f2a440628d7a32df8d9a8d32ebca8e15b02e5f752ade8417d3770cd03d
products:
  - Life Sciences
---

# Rejected Merge Request Output

A merge request that was rejected due to invalid input.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Properties

| Property Name            | Type   | Description                                                                          | Filter Group and Version | Available Version |
| ------------------------ | ------ | ------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `winningId`              | String | The Salesforce ID of the Consolidated Account that was part of the rejected request. | Small, 65.0              | 65.0              |
| `winningExternalIdField` | String | The external ID of the Consolidated Account that was part of the rejected request.   | Small, 65.0              | 65.0              |
| `losingId`               | String | The Salesforce ID of the Merged Account that was part of the rejected request.       | Small, 65.0              | 65.0              |
| `losingExternalIdField`  | String | The external ID of the Merged Account that was part of the rejected request.         | Small, 65.0              | 65.0              |
| `errorMessage`           | String | The error message explaining why the request was rejected.                           | Small, 65.0              | 65.0              |
