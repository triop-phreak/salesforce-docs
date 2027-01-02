---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa190579f17b5982216fa6e9b4bad9bc02f5189fd8b533dac409521a3934203
title: BRE Guardrails Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-bre-guardrails-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-bre-guardrails-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc93fffaee1290e35e54a0e7d659ed3538003b52904c6460c916f726c5c8e32
products:
  - Industry Solutions
---

# BRE Guardrails Result

Output representation of the BRE Guardrails result.

- JSON Sample

  - :
    
    ```nolang
    {
      "result": [
        {
          "componentName": "DecisionTable",
          "guardrails": [
            {
              "name": "MaxProcessLimit",
              "guardrailType": "RateLimit",
              "limitValue": "100",
              "currentValue": "50",
              "notificationSupported": true
            }
          ]
        }
      ]
    }
    ```

| Property Name    | Type                                            | Description                                                  | Filter Group and Version | Available Version |
| ---------------- | ----------------------------------------------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `component​Name` | String                                          | Name of the BRE component that the guardrail is fetched for. | Small, 63.0              | 63.0              |
| `guardrails`     | [Guardrails](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-guardrails.md)[] | Specify the guardrails for the provided BRE component.       | Small, 63.0              | 63.0              |
