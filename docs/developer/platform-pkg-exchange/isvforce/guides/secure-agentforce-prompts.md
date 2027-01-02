---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a4f081ef7ab926733bcede21fc1a1da769ac9939fd352b56076fbc3bbabbe6
title: Secure Your Agentforce Prompts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-agentforce-prompts.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce-prompts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0d5fe919af2be74d1959277bb60bcd1474b3ef264e6270f92e9f457a34fa47c
products:
  - AppExchange
---

# Secure Your Agentforce Prompts

A prompt is a structured set of instructions provided to an agent to guide its behavior. All Agentforce solutions listed on AgentExchange that includes prompts must adhere to these requirements.

## Sensitive and Secret Data

Make sure the prompts in your managed package don’t include sensitive or secret data. You can use [merge fields](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_template.htm&type=5) to add user input or Salesforce org data to a prompt before it’s sent to the large language model (LLM), but don’t hard code this data.

## Authentication Tokens

Prompts in your managed package must not ask users for authentication tokens. Authentication tokens include API keys, passwords, and so on. Requesting one-time passwords for user-verification purposes is permitted.

## Prompt Storage

Securely store prompts within your managed package. Use one of these approved methods.

-   [Prompt templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5)

    **note:** A prompt template that your managed package installs is visible and can be cloned, but it can't be modified by the Salesforce org it's installed in. See [Considerations for Packaging Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_considerations_packaging.htm&type=5&language=en_US).

-   [Protected custom settings](https://help.salesforce.com/s/articleView?id=platform.cs_schema_settings.htm&type=5)
-   [Protected custom metadata](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_protection.htm&type=5)

We recommend using these mechanisms wherever possible. However, if they aren’t sufficient for your use case, you can hard-code prompts directly in your Apex code.

## Prompt Injection Mitigation

Prompt injection is a vulnerability where attacker-controlled input in a prompt causes unexpected behavior or LLM outputs. It can cause unintended data generation, data leaks, harmful content generation, and other adverse effects. Make sure prompts in your managed package guard against prompt-injection attacks. When constructing a prompt that contains user-controlled or untrusted input, employ a prompt-injection mitigation strategy. You may need to use a combination of mitigation techniques.

**important:** Prompt injection mitigation is an evolving area of security guidance. Monitor the area for new strategies that can help your company mitigate prompt injection risk.

