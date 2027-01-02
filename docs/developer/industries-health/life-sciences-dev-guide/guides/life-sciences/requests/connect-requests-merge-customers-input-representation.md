---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2346fa633e81e37d7e5d1456b683a15edb725dd62b287aabe16a04b846cdd2c
title: Merge Customers Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-merge-customers-input-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-merge-customers-input-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2e3e86bb5b809dbc8bb72f1d694cc336acd6e89766da9a3c0f45f9892ca800
products:
  - Life Sciences
---

# Merge Customers Input

The request to merge a Consolidated Account with a Merged Account.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Properties

| Property Name       | Type   | Description                                                                                                                                        | Required | Available Version |
| ------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------- |
| `winningId`         | String | The Salesforce ID of the Consolidated Account. Required when a Consolidated Account external ID isn't provided. Must be unique within the request. | Required | 65.0              |
| `winningExternalId` | String | The external ID of the Consolidated Account. Required when a Consolidated Account ID isn't provided.                                               | Required | 65.0              |
| `losingId`          | String | The Salesforce ID of the Merged Account. Required when a Merged Account external ID isn't provided. Must be unique within the request.             | Required | 65.0              |
| `losingExternalId`  | String | The external ID of the Merged Account. Required when a Merged Account ID isn't provided.                                                           | Required | 65.0              |
