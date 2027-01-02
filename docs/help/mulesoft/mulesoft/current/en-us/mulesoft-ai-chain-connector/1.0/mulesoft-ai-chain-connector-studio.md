---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8021c2939e190279800c49c432ab56bc067a158ca76b6b90a9c51a86323b64d0
title: Using Anypoint Studio to Configure MuleSoft AI Chain Connector 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-ai-chain-connector/1.0/mulesoft-ai-chain-connector-studio.md
canonical_url: https://docs.mulesoft.com/mulesoft-ai-chain-connector/1.0/mulesoft-ai-chain-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ae8a90cc1400ae2cb6de44a3641c2c701613274acb947f484c757677166c5c4
description: MuleSoft Documentation Site
products:
  - MuleSoft AI Chain Connector
release: "1.0"
latest: false
---
---
product: MuleSoft AI Chain Connector
version: 1.0
---

# Using Anypoint Studio to Configure MuleSoft AI Chain Connector 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support for MuleSoft AI Chain Connector 1.0 ends on October 30, 2026. Use one of the other available
[MuleSoft AI connectors](https://docs.mulesoft.com/general/learning-map-mulesoft-ai) based on your requirements.

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure a connector in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the connector to your Mule project](#add-connector-to-project).

3.  [Configure a source for the connector’s flow](#configure-source).

4.  [Add a connector operation to the flow](#add-connector-operation).

5.  [Configure a global element for the connector](#configure-global-element).

6.  [Configure the other connector fields](#configure-other-fields).

When you run the connector, you can view the app log to check for problems in real time, as
described in [View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the connector fields, see the
[MuleSoft AI Chain Connector Reference](https://docs.mulesoft.com/mulesoft-ai-chain-connector/1.0/mulesoft-ai-chain-connector-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure Anypoint Connector for MuleSoft
AI Chain (MuleSoft AI Chain Connector):

1.  In Studio, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Connector to Your Mule Project

Add MuleSoft AI Chain Connector to your Mule project to automatically populate the XML code with the
connector’s namespace and schema location and add the required dependencies to the project’s
`pom.xml` file:

1.  In **Mule Palette**, click **(X) Search in Exchange**.

2.  In **Add Dependencies to Project**, type `mulesoft ai chain` in the search field.

3.  Click **MuleSoft AI Chain Connector** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a connector to a Mule project in Studio does not make that connector available to other
projects in your Studio workspace.

## Configure a Source

A source initiates a flow when a specified condition is met. You can configure one of these sources
to use with MuleSoft Chain AI Connector:

- **HTTP > Listener**

  Initiates a flow each time it receives a request on the configured host and port

- **Scheduler**

  Initiates a flow when a time-based condition is met

For example, to configure an **HTTP > Listener** source, follow these steps:

1.  In **Mule Palette**, select **HTTP > Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (**+**) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of the **HTTP > Listener** source in the app.

6.  On the **General** tab, specify the connection information for the connector.

7.  On the **TLS** tab, optionally specify the TLS information for the connector.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specified server.

10. Click **OK**.

## Add a Connector Operation to the Flow

When you add a connector operation to your flow, you are specifying an action for that connector to
perform.

To add an operation for MuleSoft AI Chain Connector, follow these steps:

1.  In **Mule Palette**, select **MuleSoft AI Chain Connector** and then select the operation to
    add.

    ![Mule palette in Studio with MuleSoft AI Chain selected and all of the connector’s operations listed](/mulesoft/current/en-us/mulesoft-ai-chain-connector/1.0/_images/mulesoft-ai-chain-palette-operations.png)

2.  Drag the operation onto the Studio canvas, next to the source.

## Configure a Global Element for the Connector

When you configure a connector, configure a global element that all instances of that connector in
the app can use. Configuring a global element requires you to provide the authentication credentials
that the connector requires to access the target system.

You can reference a configuration file that contains ANT-style property placeholders (recommended),
or you can enter your authorization credentials in the global configuration properties. For
information about the benefits of using property placeholders and how to configure them, see
[Anypoint Connector Configuration](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview).

To configure the global element for MuleSoft AI Chain Connector, follow these steps:

1.  Select the operation in the Studio canvas.

2.  On the properties screen for the operation, click the Add (**+**) icon to access the global
    element configuration fields.

3.  In the **Global Elements Properties > General** tab, choose your preferred large language model
    (LLM) type from **LLM**:

    - Anthropic

    - Azure OpenAI

    - Groq AI

    - Hugging Face

    - Mistral AI

    - Ollama

    - OpenAI

4.  From **Config type**, choose from these configuration types:

    - **Environment Variables**

      This configuration requires you to set the environment variables in the operating system where
      Mule runtime is deployed. When you choose this option, enter a `-` in the **File path** field.

      Based on the LLM type you chose, you must set different environment variables. These are the
      supported environment variables based on the supported LLM types:

      - Anthropic: `ANTHROPIC_API_KEY`

      - Azure OpenAI: `AZURE_OPENAI_ENDPOINT- AZURE_OPENAI_KEY- AZURE_OPENAI_DEPLOYMENT_NAME`

      - Groq AI: `GROQ_API_KEY`

      - Hugging Face: `HUGGING_FACE_API_KEY`

      - MistralAI: `MISTRAL_AI_API_KEY`

      - OpenAI: `OPENAI_API_KEY`

      - Ollama: `OLLAMA_BASE_URL`

        ![Global Element Properties window with configuration fields filled out for the Environment Variables configuration type](/mulesoft/current/en-us/mulesoft-ai-chain-connector/1.0/_images/mulesoft-ai-chain-config-studio.png)

    - **Configuration JSON**

      This configuration requires you to provide a configuration JSON file with all the required LLM
      properties.

      This is an example of the configuration JSON file:

      ```json
      {
        "OPENAI": {
          "OPENAI_API_KEY": "YOUR_OPENAI_API_KEY"
        },
        "MISTRAL_AI": {
          "MISTRAL_AI_API_KEY": "YOUR_MISTRAL_AI_API_KEY"
        },
        "OLLAMA": {
          "OLLAMA_BASE_URL": "http://baseurl.ollama.com"
        },
        "GROQAI_OPENAI": {
          "GROQ_API_KEY": "YOUR_GROQAI_APIKEY"
        },
        "HUGGING_FACE": {
          "HUGGING_FACE_API_KEY": "YOUR_HUGGING_FACE_API_KEY"
        },
        "ANTHROPIC": {
          "ANTHROPIC_API_KEY": "YOUR_ANTHROPIC_API_KEY"
        },
        "AZURE_OPENAI": {
          "AZURE_OPENAI_KEY": "YOUR_AZURE_OPENAI_KEY",
          "AZURE_OPENAI_ENDPOINT": "http://endpoint.azure.com",
          "AZURE_OPENAI_DEPLOYMENT_NAME": "YOUR_DEPLOYMENT_NAME"
        }
      }
      ```

      Make sure you fill out the required properties for your LLM type. You can store the file
      externally or add it directly in the Mule application under the `src/main/resource` folder by
      using this DataWeave expression:

      ```dataweave
      mule.home ++ "/apps/" ++ app.name ++ "/envVars.json"
      ```

5.  In **File path**, enter `-` if you chose **Environment Variables** as the configuration type. If
    you chose **Configuration JSON**, enter the path to the JSON file, or the DataWeave expression
    if you are storing it in the Mule application under the `src/main/resource` folder.

6.  In **Model name**, choose from the supported models for the LLM provider.

7.  In **Temperature**, enter a number between `0` and `2`, or use the default value `0.7`.

    The temperature is used to control the randomness of the output. When you set it higher, you’ll
    get more random outputs. When you set it lower, towards `0`, the values are more deterministic.

8.  In **LLM Timeout**, enter the number of seconds of when to time out the request. The default is
    `60` seconds.

9.  In **Max tokens**, enter the number of LLM tokens to use when generating a response.

    This parameter helps control the usage and costs when engaging with LLMs.

10. Click **OK**.

## Configure Additional Connector Fields

After you configure a global element for the connector, configure the other required fields. The
required fields vary depending on which connector operation you use.

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Platform, the app log output is visible on the Anypoint
  Studio console window.

- If you’re running the app using Mule from the command line, the app log output is visible in your
  operating system console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`. You can configure the location of
the log path in the app log file `log4j2.xml`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [MuleSoft AI Chain Connector Reference](https://docs.mulesoft.com/mulesoft-ai-chain-connector/1.0/mulesoft-ai-chain-connector-reference)

- [MuleSoft AI Chain - Additional Configuration Information](https://docs.mulesoft.com/mulesoft-ai-chain-connector/1.0/mulesoft-ai-chain-additional-config)

- [Salesforce Help](https://help.salesforce.com)
