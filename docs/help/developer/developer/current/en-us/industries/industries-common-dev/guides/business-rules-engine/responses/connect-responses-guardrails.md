---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 555e44541051fda429c131d61b4b049168ffe07d3ed21d98fbf1dc9407463968
title: Guardrails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-guardrails.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-guardrails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fb7680373145781552116fcc73b03a212390582753f4906dfa4fd62e9f203e5
products:
  - Industry Solutions
---

# Guardrails

Output representation of each guardrail that includes information to manage system thresholds and notifications in BRE components.

- JSON Sample

  - :
    
    ```nolang
    {
      "guardrails": {
        "name": "MaxProcessLimit",
        "guardrailType": "RateLimit",
        "limitValue": "100",
        "currentValue": "50",
        "notificationSupported": true
      }
    }
    ```

| Property Name                              | Type                                                                    | Description                                                                                          | Filter Group and Version | Available Version |
| ------------------------------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `currentValue`                             | String                                                                  | Current value of the guardrail.                                                                      | Small, 63.0              | 63.0              |
| {% future %}`currentValues`{% endfuture %} | [Guardrail Current Value](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-guardrail-current-value.md) | Resource type and the row-level current values of the guardrail. For future use only.                | Small, 63.0              | 63.0              |
| `guardrail​Type`                           | Guardrail Type (enumeration of type string)                             | Type of guardrail. <br>Valid values are:<br><ul><li>`RateLimit`</li><li>`OrgValueLimit`</li></ul>    | Small, 63.0              | 63.0              |
| `limitValue`                               | String                                                                  | Default or configured value of the given guardrail                                                   | Small, 63.0              | 63.0              |
| {% future %}`maxValue`{% endfuture %}      | String                                                                  | Maximum value of the given guardrail. For future use only.                                           | Small, 63.0              | 63.0              |
| `multiValue`                               | Boolean                                                                 | Specifies details if the current values are determined by an org level or aggregation of row levels. | Small, 63.0              | 63.0              |
| `name`                                     | String                                                                  | Name of the guardrail.                                                                               | Small, 63.0              | 63.0              |
| `notification​Supported`                   | Boolean                                                                 | Indicates whether the guardrail supports notifications (`true`) or not (`false`).                    | Small, 63.0              | 63.0              |
