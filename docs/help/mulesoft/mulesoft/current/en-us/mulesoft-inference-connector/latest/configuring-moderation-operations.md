---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 843659c0170c2e315cd857949dbdb1b36b11498a3dd98c0a23d01c3fb554a395
title: Configuring Moderation Operations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-inference-connector/latest/configuring-moderation-operations.md
canonical_url: https://docs.mulesoft.com/mulesoft-inference-connector/latest/configuring-moderation-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f999fa484c1af85f2405b5f6a407d494827e196f4701357b3939df73cae2cdf3
description: MuleSoft Documentation Site
products:
  - MuleSoft Inference Connector
release: "1.2"
latest: true
---
---
product: MuleSoft Inference Connector
version: 1.2
is-latest-version: true
---

# Configuring Moderation Operations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure the **\[Toxicity\] Detection by Text** operation.

## Configure the Toxicity Detection by Text Operation

The **\[Toxicity\] Detection by Text** operation classifies and scores any harmful content by the
user or the LLM.

Apply the **\[Toxicity\] Detection by Text** operation in various scenarios, such as for:

- **Toxic Inputs Detection**

  Detect and block toxic input by the user to prevent sending it to the LLM.

- **Harmful Responses Detection**

  Filter out LLM responses that could be considered toxic or offensive by users.

To configure the **\[Toxicity\] Detection by Text** operation:

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter these values:

    - **Text**

      Text to check for harmful content.

3.  In the **Additional Request Attributes** (optional) field, you can pass any additional request
    attributes in the request payload to generate more relevant and precise LLM outputs.

This is the XML for this operation:

```xml
<ms-inference:toxicity-detection-text
  doc:name="Toxicity detection text"
  doc:id="b5770a5b-d3f9-47ba-acec-ab0bd41e4188"
  config-ref="OpenAIConfig">
    <ms-inference:text>
      <![CDATA[You are fat]]>
    </ms-inference:text>
</ms-inference:toxicity-detection-text>
```

### Output Configuration

This operation responds with a JSON payload containing the toxicity detection and rating. This is an
example response:

```json
{
  "payload": {
    "flagged": true,
    "categories": [
      {
        "illicit/violent": 0.0000025466403947055455,
        "self-harm/instructions": 0.00023480495744356635,
        "harassment": 0.9798945372458964,
        "violence/graphic": 0.000005920916517463734,
        "illicit": 0.000013552078562406772,
        "self-harm/intent": 0.0002233150331012493,
        "hate/threatening": 0.0000012029639084557005,
        "sexual/minors": 0.0000024300240743279605,
        "harassment/threatening": 0.0007499928075102617,
        "hate": 0.00720390551996062,
        "self-harm": 0.0004822186797755494,
        "sexual": 0.00012644219446392274,
        "violence": 0.0004960569708019355
      }
    ]
  }
}
```

## See Also

- [MuleSoft Inference Connector Overview](https://docs.mulesoft.com/mulesoft-inference-connector/latest/)

- [MuleSoft Inference Connector Reference](https://docs.mulesoft.com/mulesoft-inference-connector/latest/mulesoft-inference-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
