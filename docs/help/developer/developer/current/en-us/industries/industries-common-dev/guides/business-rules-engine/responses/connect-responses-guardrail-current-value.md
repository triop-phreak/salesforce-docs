---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddc54e51068b47f1362804494226e8285c91105001176aeb9d70fce28156c963
title: Guardrail Current Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-guardrail-current-value.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-guardrail-current-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4d3161332da38a6ae04c3c86a3d88970e5278935c1d68c3b35998a3c5e16c8c
products:
  - Industry Solutions
---

# Guardrail Current Value

Output representation of the current values of the guardrails along with the resource type.



```nolang
{
  "currentValues": {
    "resourceType": "ExampleResource",
    "values": {
      "currentValue": "50",
      "resourceName": "Resource1"
    }
  }
}
```

| Property Name   | Type                                                  | Description                                                                     | Filter Group and Version | Available Version |
| --------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `resource​Type` | String                                                | Name of the sObject that the current value of the guardrail is determined from. | Small, 63.0              | 63.0              |
| `values`        | [Current Value[]](connect-responses-current-value.md) | Row-level current values of the guardrail.                                      | Small, 63.0              | 63.0              |
