---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 364ad260f9d204e9bd16a4d7c4e06b74b03aa6b3b2783a6e14cbbc641962255b
title: Configuring Image Generation Operations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-bedrock-connector/latest/configuring-image-generation-operations.md
canonical_url: https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-image-generation-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e7fe4633e712edddefe3c949400444713c9d58ffe4a68d42e72b915bf3676e41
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

# Configuring Image Generation Operations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure the **IMAGE Generate** operation.

## Configure the IMAGE Generate Operation

The **IMAGE Generate** operation generates an image based on a prompt sent to Amazon Bedrock.

To configure the **IMAGE Generate** operation:

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter these values:

    - **Text to image**

      Instructions for the image generation. Provide a text description of the image you want to
      generate.

    - **Avoid in image**

      Instructions specifying what should be avoided in the generated image.

    - **Full path output**

      The complete file path where the generated image should be saved. For example:
      `mule.home "/apps/" app.name ++ "/Image.png"`.

    - **Model name**

      The name of the model to be used for image generation. Select any model from the supported LLM
      Providers.

    - **Num of images**

      The number of images to generate (default: 1).

    - **Height**

      Height of the generated image in pixels (default: 512).

    - **Width**

      Width of the generated image in pixels (default: 512).

    - **Cfg scale**

      CFG scale value for image generation (default: 8.0).

    - **Seed**

      Seed for randomizing image generation (default: 0).

This is the XML for this operation:

```xml
<ms-bedrock:image-generate
  doc:name="Image generate"
  doc:id="8304d49f-5e96-4514-ac4c-7abf48fcd8f3"
  config-ref="AWS"
  TextToImage="#[payload.prompt]"
  fullPathOutput='#[mule.home ++ "/apps/" ++ app.name ++ "/Image.png"]'
  AvoidInImage="#[payload.avoid]"
  modelName="amazon.titan-image-generator-v1"
/>
```

### Output Configuration

This operation responds with a JSON payload with the path of the generated image.

## See Also

- [Amazon Bedrock Connector Overview](https://docs.mulesoft.com/amazon-bedrock-connector/latest/)

- [Amazon Bedrock Connector Reference](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
