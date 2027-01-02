---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f3cd8d7247efea0452e02e75bc9cc2375ef42216c8e1d8137c8147b903a9c05
title: Configuring Foundational Model Operations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-bedrock-connector/latest/configuring-foundational-model-operations.md
canonical_url: https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-foundational-model-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 211e740dcce3e7d5c3329c158ec943e81f35bf2430be11bf247c593ee31cfbc5
description: MuleSoft Documentation Site
products:
  - Amazon Bedrock Connector
release: "1.1"
latest: true
---
---
product: Amazon Bedrock Connector
version: 1.1
is-latest-version: true
---

# Configuring Foundational Model Operations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure the **FOUNDATIONAL Model Details** and **FOUNDATIONAL Model List** operations.

## Configure the FOUNDATIONAL Model Details Operation

The **FOUNDATIONAL Model Details** operation gets additional details for a foundational model.

To configure the **FOUNDATIONAL Model Details** operation:

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter these values:

    - **Model name**

      The name of the LLM. You can select any model from the supported LLM Providers.

This is the XML for this operation:

```xml
<ms-bedrock:foundational-model-details
  doc:name="Foundational model details"
  doc:id="d1abedc9-8600-440c-af24-2f913fff4dbe"
  config-ref="AWS"
  modelName="ai21.j2-mid-v1"
/>
```

### Output Configuration

This operation responds with a JSON payload. This is an example response:

```json
{
  "modelName": "Jurassic-2 Mid",
  "responseStreamingSupported": false,
  "modelId": "ai21.j2-mid-v1",
  "inputModalities": ["TEXT"],
  "outputModalities": ["TEXT"],
  "inferenceTypesSupported": ["ON_DEMAND"],
  "modelArn": "arn:aws:bedrock:us-east-1::foundation-model/ai21.j2-mid-v1",
  "modelLifecycleStatus": "ACTIVE",
  "customizationsSupported": [],
  "providerName": "AI21 Labs"
}
```

- `modelName`: The name of the model.

- `responseStreamingSupported`: Whether the model supports response streaming.

- `modelId`: The unique identifier for the model.

- `inputModalities`: The input modalities supported by the model.

- `outputModalities`: The output modalities supported by the model.

- `inferenceTypesSupported`: The inference types supported by the model.

- `modelArn`: The Amazon Resource Name (ARN) for the model.

- `modelLifecycleStatus`: The lifecycle status of the model.

- `customizationsSupported`: The customizations supported by the model.

- `providerName`: The name of the provider.

## Configure the FOUNDATIONAL Model List Operation

The **FOUNDATIONAL Model List** operation gets a list of all available foundational models on the
AWS region.

To configure the **FOUNDATIONAL Model List** operation:

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter these values: This is the XML for
    this operation:

```xml
<ms-bedrock:foundational-models-list
  doc:name="Foundational models list"
  doc:id="a1683e27-72d8-42b4-9493-48ea5259f8c0"
  config-ref="AWS"
/>
```

### Output Configuration

This operation responds with a JSON payload. This is an example response:

```json
[
    {
        "modelName": "Amazon",
        "responseStreamingSupported": true,
        "modelId": "amazon.titan-tg1-large",
        "provider": "Titan Text Large",
        "inputModalities": [
            "TEXT"
        ],
        "outputModalities": [
            "TEXT"
        ],
        "inferenceTypesSupported": [
            "ON_DEMAND"
        ],
        "modelArn": "arn:aws:bedrock:us-east-1::foundation-model/amazon.titan-tg1-large",
        "modelLifecycleStatus": "ACTIVE",
        "customizationsSupported": []
    },
    {
      ...
    },
    ...
]
```

- `modelName`: The name of the model.

- `responseStreamingSupported`: Whether the model supports response streaming.

- `modelId`: The unique identifier for the model.

- `provider`: The name of the provider.

- `inputModalities`: The input modalities supported by the model.

- `outputModalities`: The output modalities supported by the model.

- `inferenceTypesSupported`: The inference types supported by the model.

- `modelArn`: The Amazon Resource Name (ARN) for the model.

- `modelLifecycleStatus`: The lifecycle status of the model.

- `customizationsSupported`: The customizations supported by the model.

## See Also

- [Amazon Bedrock Connector Overview](https://docs.mulesoft.com/amazon-bedrock-connector/latest/)

- [Amazon Bedrock Connector Reference](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
