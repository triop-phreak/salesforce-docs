---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70a9630aaefbf857c9b61949db48c900b786455b6f629e9ea749ef22fe6b078a
title: Compliance Procedure Business Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-procedure-business-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-procedure-business-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b009b378e5a89b62c8e00d0a6f62c48c33ef5943eaac892ce10f49a03bd5e85
products:
  - Industry Solutions
---

# Compliance Procedure Business Context Input

Input representation of a business context with the parameter name and value.

## JSON Example



```nolang
{
  "paramName": "accountId",
  "paramValue": "00100000000AA1"
}
```

## Properties

| Name         | Type   | Description                                                                | Required or Optional | Available Version |
| ------------ | ------ | -------------------------------------------------------------------------- | -------------------- | ----------------- |
| `paramName`  | String | Name of the business context parameter.                                    | Required             | 65.0              |
| `paramValue` | String | Value for the business context parameter, such as record ID or context ID. | Required             | 65.0              |
