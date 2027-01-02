---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8791a21e39d2d0c70dc52930d8aa0e4d3768cf9e2326682a20f8efc83ddd7d72
title: Compliance Logging Business Context Evidence Value Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-logging-business-context-evidence-value-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-logging-business-context-evidence-value-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc1e6f118da0d0816e7545d8d312ffddd4e6c700787a35cfdb7617ca0c3b046e
products:
  - Industry Solutions
---

# Compliance Logging Business Context Evidence Value Input

Input representation of the generic context and evidence value.

## JSON Example



```nolang
"businessContextAndEvidence": { // optional
"clientId": "001Z9000002G3ygIAC",
"advisorId": "005xx0000000000001",
"productId": "00Pxx0000000000001",
"acceptableRisk": "true",
"productRisk": "85"
}
```

## Properties

| Name    | Type   | Description                                                                     | Required or Optional | Available Version |
| ------- | ------ | ------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `value` | Object | Information on the business context and evidence that's used in the evaluation. | Required             | 64.0              |
