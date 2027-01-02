---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba7533ea7ac51e1fc2f07a51557970e242b7191e2ec463444f4063017df2b867
title: Configure a Model Router for an Agent Broker
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-network/latest/agent-network-model-router.md
canonical_url: https://docs.mulesoft.com/agent-network/latest/agent-network-model-router
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8918516fae82c9b69761c6368626270d610e0fa04b6d77db565a7fbab4e97ecd
description: MuleSoft Documentation Site
products:
  - Build Agent Networks
release: "2.0"
latest: true
---
---
product: Build Agent Networks
version: 2.0
is-latest-version: true
---

# Configure a Model Router for an Agent Broker

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure a Model Router as the LLM provider for an agent broker. A Model Router supports OpenAI,
Anthropic, and Gemini models when its input format matches the underlying model.

> [!NOTE] Use a Model Router whose format matches its underlying model. Although a Model Router can
> transcode another model to the OpenAI format, agent networks don’t support such configurations.

1.  Create and configure a Model Router. Select a model-based routing strategy. For instructions,
    see [Create a Model Proxy](https://docs.mulesoft.com/agent-fabric/model-proxy-create-model-proxy).

2.  In Anypoint Exchange,
    [request access to the Model Router asset](https://docs.mulesoft.com/exchange/to-request-access), and save the
    client ID and client secret.

3.  In `agent-network.yaml`, declare the Model Router as an LLM in the `registry.llms` section.

    1.  Set `inputFormat` to `openai`, `anthropic`, or `gemini` to match the format you selected for
        the Model Router.

    2.  Set `authentication` to `apikey-client-credentials` and, optionally, list the models that
        the broker can call.

        ```yaml
        registry:
          llms:
            modelRouterOpenAI:
              info:
                label: OpenAI Model Router
              metadata:
                platform: OpenAI Model Router
                inputFormat: openai
                authentication:
                  - kind: apikey-client-credentials
                models:
                  - id: gpt-5-mini
                    label: GPT-5 Mini
        ```

4.  In the `context.connections` section of `agent-network.yaml`, add an LLM connection for the
    Model Router.

    1.  Set `url` to the Model Router URL and use the client ID and client secret from Anypoint
        Exchange.

        ```yaml
        context:
          connections:
            model_router_openai_connection:
              kind: llm
              ref:
                name: modelRouterOpenAI
              url: https://<model-router-url>
              authentication:
                kind: apikey-client-credentials
                clientId:
                  value: ${modelRouterOpenAI.clientId}
                clientSecret:
                  value: ${modelRouterOpenAI.clientSecret}
        ```

5.  In `exchange.json`, declare the client ID and client secret as secret variables.

    ```json
    {
      "metadata": {
        "variables": [
          {
            "name": "modelRouterOpenAI.clientId",
            "description": "Client ID for the Model Router",
            "default": "",
            "secret": true
          },
          {
            "name": "modelRouterOpenAI.clientSecret",
            "description": "Client secret for the Model Router",
            "default": "",
            "secret": true
          }
        ]
      }
    }
    ```

6.  In the broker’s `.agent` file, configure the LLM to use the connection.

    1.  Set `kind` to `OpenAI`, `Anthropic`, or `Gemini` to match the Model Router’s `inputFormat`.

    2.  Set `model` to a model declared in `registry.llms`.

        ```yaml
        config:
          default_llm: @llm.modelRouterOpenAI

        llm:
          modelRouterOpenAI:
            target: "llm://model_router_openai_connection"
            kind: "OpenAI"
            model: "gpt-5-mini"
        ```

## See Also

- [Large Language Model Support](https://docs.mulesoft.com/agent-network/latest/agent-network-overview#llm-support)

- [LLMs](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference#llms)

- [LLM Section](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference#llm-section)
