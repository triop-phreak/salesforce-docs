---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f898817d5c40342ec2adc022380b7ddac340803ed5ff83335756bede94b6c29
title: Test a Model Proxy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/model-proxy-try-out.md
canonical_url: https://docs.mulesoft.com/agent-fabric/model-proxy-try-out
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0933a97030f0a90904885717357fff44db831f1349626a6a39addc111ffe736
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
---

# Test a Model Proxy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The try out feature lets you validate your model proxy configuration by testing mock LLM prompts
without making external API requests. You can verify response messages, response headers, the
routing path, and which model services each request. The feature is available only for model proxies
configured with OpenAI input format.

With this feature, you can verify:

- What response message your model proxy returns.

- What response headers are returned.

- What model services the response is routed to.

- Why a request is sent to a specific route.

> [!NOTE] The Try Out feature only supports Model Proxies configured with OpenAI input format. For
> Model Proxies configured with Gemini or Anthropic native formats, use the request examples in
> [Send Requests to Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy-request) to test your proxy.

To test your model proxy:

1.  From API Manager in Anypoint Platform, click **Model Proxies**.

2.  Click the name of the model proxy you want to test.

3.  Click **Try out**.

4.  Configure any authentication or other headers your request requires.

5.  Enter your test prompt.

6.  Click **Run test**.

7.  View the **LLM response**, **Response headers**, and **Test result** for details about your test
    request.
