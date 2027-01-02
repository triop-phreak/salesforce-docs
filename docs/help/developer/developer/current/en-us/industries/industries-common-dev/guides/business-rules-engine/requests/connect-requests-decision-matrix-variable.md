---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11b060a51b8c3ac2bd7e7b065e60b87f1a9531d890d60386f4dd757549e13959
title: Decision Matrix Variable Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-matrix-variable.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-variable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f94a0a6295181b2ffa98bf2fa4bb69492666f7fecd965e19e90f0c65b966f303
products:
  - Industry Solutions
---

# Decision Matrix Variable Input

Input representation of the variables in an input passed to a decision matrix lookup.

## Properties

| Name    | Type   | Description                         | Required or Optional | Available Version |
| ------- | ------ | ----------------------------------- | -------------------- | ----------------- |
| `name`  | String | The name of the variable.           | Required             | 55.0              |
| `value` | Object | The value assigned to the variable. | Required             | 55.0              |
