---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2ed213527cfd329ef3f7d62b4e95961332520cc816e7eb54fb2994e9c2165a08
title: Configuring Sentiment Operations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-ai-chain-connector/latest/configuring-sentiment-operations.md
canonical_url: https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/configuring-sentiment-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f81fab09fc1efda7a8a4545f132d08de82e89bae06bae3e34e40b44568049a52
description: MuleSoft Documentation Site
products:
  - MuleSoft AI Chain Connector
release: "2.0"
latest: true
---
---
product: MuleSoft AI Chain Connector
version: 2.0
is-latest-version: true
---

# Configuring Sentiment Operations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configure the Sentiment Analyzer Operation

Use the **Sentiment analyzer** operation to send a simple prompt request to the configured LLM. This
operation uses a plain text prompt as input and responds with a sentiment for the input text. The
sentiment value can be NEUTRAL, POSITIVE, or NEGATIVE.

To configure the **Sentiment analyzer** operation:

1.  Select the operation on the Studio canvas.

2.  In the **General** properties section, enter plain text to analyze for its sentiment in the
    **Prompt** field.

This is the XML configuration for this operation:

```xml
<ms-aichain:sentiment-analyze
  doc:name="Sentiment analyze"
  doc:id="cad4ef27-5c85-47f7-a68c-f666809b0846"
  config-ref="MAC_AI_Llm_configuration"
  data="#[payload.inputText]"
/>
```

### Output Configuration

This operation responds with a JSON payload that contains the sentiment of the input text.
Additionally, attributes such as token usage and sentiment details are included as part of the
metadata (attributes) but not within the main payload.

This is an example response of the JSON payload:

```json
{
  "response": "POSITIVE"
}
```

Along with the JSON payload, the operation returns attributes, which include information about token
usage, for example:

```json
{
  "tokenUsage": {
    "outputCount": 2,
    "totalCount": 39,
    "inputCount": 37
  },
  "additionalAttributes": {
    "isPositive": "false"
  }
}
```

## See Also

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)

- [Using Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [MuleSoft AI Chain Connector Overview](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/)

- [MuleSoft AI Chain Connector Reference](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
