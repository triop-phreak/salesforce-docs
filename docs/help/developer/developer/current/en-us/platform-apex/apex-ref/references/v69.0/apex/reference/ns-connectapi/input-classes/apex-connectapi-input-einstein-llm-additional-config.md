---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de15f53d98b524982bcaf0011fec9c7251031ea4d9cd8ad956738ad421a7f3e
title: ConnectApi.​EinsteinLlm​Additional​ConfigInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-einstein-llm-additional-config.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-einstein-llm-additional-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e26faaf42e50081e98bddd9c454a020ff3040879aa4c9179a0cf17c1bf2e369
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinLlm​Additional​ConfigInput

Additional configuration information for the LLM provider.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additional​Parameters`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​WrappedValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-wrapped-valu.md)>|Map of parameters and values for the LLM provider.|Optional|60.0|
|`application​Name`|String|Name of the application.|Required|60.0|
|`enable​PiiMasking`|Boolean|Specifies whether to mask personally identifiable information (PII) (`true`) or not (`false`).|Optional|60.0|
|`frequency​Penalty`|Double|Use to reduce the repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they already appeared in the prompt or in prior generations. Minimum value is `0.0`. Maximum value is `1.0`.|Optional|60.0|
|`maxTokens`|Integer|Maximum number of tokens to generate.|Optional|60.0|
|`num​Generations`|Integer|Number of generation requests to send to the LLM provider.|Optional|60.0|
|`presence​Penalty`|Double|Use to reduce the repetitiveness of generated tokens. This value is similar to frequency penalty, except that this penalty is applied equally to all tokens that already appeared, regardless of their exact frequencies. Minimum value is `0.0`, and maximum value is `1.0`.|Optional|60.0|
|`stopSequences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Generated text is cut at the end of the earliest occurrence of a stop sequence.|Optional|60.0|
|`temperature`|Double|Sampling temperature to use. Higher values mean the model takes more risks. Lower temperatures mean that generations are less random. Minimum value is `0.0`, and maximum value is `1.0`|Optional|60.0|

