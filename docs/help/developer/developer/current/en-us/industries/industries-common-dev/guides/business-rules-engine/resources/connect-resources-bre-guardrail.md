---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6956eefaf2c1864dc79653b2146570adf450e9d54c97936ba83d23b8b98436e5
title: Guardrails (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/connect-resources-bre-guardrail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-bre-guardrail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1dd4b780a2bf6e8b88d68655e8b5688c1539f504eea0784bb0fe41b143cc720
products:
  - Industry Solutions
---

# Guardrails (GET)

Fetches guardrails from the Business Rules Engine (BRE) to manage rate limits for BRE components.

## Resource



```nolang
/connect/business-rules/guardrails
```

## Example POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/business-rules/guardrails
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

63.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name           | Type    | Description                                                                                                                                                                                                                                                                                                                                                            | Required or Optional | Available Version |
| ------------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `componentNames`         | String  | BRE component to fetch the guardrails. It contains a comma-separated list of predefined components. <br>Valid component values are:<br><ul><li>`ExpressionSet`</li><li>`DecisionTable`</li><li>`DecisionMatrix`</li><li>`Explainability`</li><li>`DynamicRules`</li></ul>If no values are provided, guardrails for all components accessible to the user are returned. | Optional             | 63.0              |
| `isNotification​Enabled` | Boolean | Indicates whether to return only the guardrails with enabled notifications (`true`) or not (`false`).                                                                                                                                                                                                                                                                  | Optional             | 63.0              |

## Response Body for GET

[BRE Guardrails](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-bre-guardrails.md)
