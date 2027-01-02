---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56657d25ab8bc5faa0ac46a0ae80d4436585f0d8a54c5308f9287dc736dc5825
title: BRE Guardrails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-bre-guardrails.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-bre-guardrails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25fe9c40b03aafbd9b2f443d55807859e857a4b9c1d7fefc7cc4679d395de678
products:
  - Industry Solutions
---

# BRE Guardrails

Output representation of the BRE guardrails for each component.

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

| Property Name | Type                                                                  | Description                                             | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------ | ----------------- |
| `result`      | [BRE Guardrails Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-bre-guardrails-result.md)[] | Guardrails associated with the specified BRE component. | Small, 63.0              | 63.0              |
