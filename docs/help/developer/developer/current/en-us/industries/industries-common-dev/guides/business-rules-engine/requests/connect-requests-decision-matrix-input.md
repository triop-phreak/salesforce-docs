---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e1157cf67ae43154af1b03f9f064e09ac8d90364c2b1fc81257834264f8de35
title: Decision Matrix Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-matrix-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deec91de67b0b80852015f321f1a4c52e864d0e98d24af2881eb7c1b5851e18f
products:
  - Industry Solutions
---

# Decision Matrix Input

Input representation of the inputs passed to a decision matrix for lookup.

## Properties

| Name    | Type                                                                          | Description                    | Required or Optional | Available Version |
| ------- | ----------------------------------------------------------------------------- | ------------------------------ | -------------------- | ----------------- |
| `input` | [Decision Matrix Variable List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-variable.md) | List of variables in an input. | Required             | 55.0              |
