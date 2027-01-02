---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78f17fbedbbeef20c60c2648840b156e95caf19c52fdc8bf2df9980654b1be20
title: Configuring Chat Operations for Einstein AI Connector 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/einstein-ai-connector/latest/configuring-chat-operations.md
canonical_url: https://docs.mulesoft.com/einstein-ai-connector/latest/configuring-chat-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 933d5ea59c5ed12c3098ed8b87c7f051efce06ad105e65867bfcc73dcc7f34fb
description: MuleSoft Documentation Site
products:
  - Einstein AI Connector
release: "2.0"
latest: true
---
---
product: Einstein AI Connector
version: 2.0
is-latest-version: true
---

# Configuring Chat Operations for Einstein AI Connector 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configure the Chat Answer Prompt Operation

The **Chat answer prompt** operation sends a request to the configured LLM. This operation uses a
plain text prompt as input and responds with a plain text answer.

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter plain text for the **Prompt**.

3.  In **Additional properties**, enter these values:

    - **Model name**

      Select the model name. The default is `OpenAI GPT 3.5 Turbo`.

    - **Probability**

      Enter the probability of the model staying accurate. The default is `0.8`. **Locale**

      Enter the localization information, which can include the default locale, input locale(s), and
      expected output locale(s). The default is `en_US`.

This is the XML configuration for this operation:

```xml
<ms-einstein-ai:chat-answer-prompt
  doc:name="Chat answer prompt"
  doc:id="66426c0e-5626-4dfa-88ef-b09f77577261"
  config-ref="Einstein_AI">
  <ms-einstein-ai:prompt>#[payload.prompt]</ms-einstein-ai:prompt>
</ms-einstein-ai:chat-answer-prompt>
```

## Configure the Chat Generate from Messages Operation

The **Chat generate from messages** operation is a prompt request operation to the configured LLM,
with provided messages. This operation accepts multiple messages and uses a plain text prompt as
input. The operation responds with a plain text answer.

1.  Select the operation on the Anypoint Code Builder or Studio canvas.

2.  In the **General** properties tab for the operation, enter plain text for the **Messages**.

3.  In **Additional properties**, enter these values:

    - **Model name**

      Select the model name. The default is `OpenAI GPT 3.5 Turbo`.

    - **Probability**

      Enter the probability of the model staying accurate. The default is `0.8`. **Locale**

      Enter the localization information, which can include the default locale, input locale(s), and
      expected output locale(s). The default is `en_US`.

This is the configuration XML for this operation:

```xml
<ms-einstein-ai:chat-generate-from-messages
  doc:name="Chat generate from messages"
  doc:id="94fa27f3-18ce-436c-8a5f-10b8dbfa4ea3"
  config-ref="Einstein_AI">
  <ms-einstein-ai:messages>#[payload.messages]</ms-einstein-ai:messages>
</ms-einstein-ai:chat-generate-from-messages>
```

## See Also

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)

- [Einstein AI Connector Overview](https://docs.mulesoft.com/einstein-ai-connector/latest/)

- [Einstein AI Connector Reference](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
