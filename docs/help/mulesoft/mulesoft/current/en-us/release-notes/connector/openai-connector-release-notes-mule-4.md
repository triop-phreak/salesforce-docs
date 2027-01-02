---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d20f150574a6a1e41309beba5aa06d1d4c0a629c909ebef376a5cb5c81856d0c
title: OpenAI Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/openai-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/openai-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3180396b28d3c5d0ff56032508022ffe84d5b8c19b64dabd5700e8ef3d950cf7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# OpenAI Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for OpenAI (OpenAI Connector) enables Mule applications to access the OpenAI API.

Guide: [OpenAI Connector User Guide](https://docs.mulesoft.com/openai-connector/latest/)

## 1.1.2

**October 7, 2026**

### What’s New

- OpenAI Connector now supports the OpenAI Responses API with the
  [**Create Response**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#CreateResponse),
  [**Retrieve Response**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#RetrieveResponse),
  [**Delete Response**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#DeleteResponse),
  and
  [**List Response Input Items**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#ListResponseInputItems)
  operations.

- OpenAI Connector now supports the OpenAI Conversations API with the
  [**Create Conversation**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#CreateConversation),
  [**Retrieve Conversation**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#RetrieveConversation),
  [**Update Conversation**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#UpdateConversation),
  [**Delete Conversation**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#DeleteConversation),
  [**Create Conversation Items**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#CreateConversationItems),
  [**List Conversation Items**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#ListConversationItems),
  [**Retrieve Conversation Item**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#RetrieveConversationItem),
  and
  [**Delete Conversation Item**](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#DeleteConversationItem)
  operations.

- The deprecated OpenAI Assistants API operations, including its thread, message, and run
  operations, are removed: **Create Assistant**, **Get Assistant**, **List Assistants**, **Modify
  Assistant**, **Create Thread**, **Retrieve Thread**, **Modify Thread**, **Delete Thread**,
  **Create Thread And Run**, **Create Message**, **Retrieve Message**, **Modify Message**, and
  **List Message**. Before you upgrade, update any flows that use these operations, for example by
  migrating them to the Responses and Conversations operations.

- The connection test now validates the connection by calling the OpenAI **List Models** endpoint
  instead of the Assistants endpoint.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.10.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17, 21</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <a href="https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference#CreateChatCompletion"><strong>Create Chat Completion</strong></a> operation now processes responses from GPT-5 search models. These responses can omit <code>logprobs</code>, have null values for <code>refusal</code> or message content, and include <code>annotations</code> with URL citations. Previously, these responses didn’t match the expected response schema.</p></td><td><p>W-23981494</p></td></tr></tbody></table>

## 1.0.19

**August 31, 2026**

### What’s New

This release includes only non-user-impacting changes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.10.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17, 21</p></td></tr></tbody></table>

## 0.1.1

**July 1, 2026**

### What’s New

This release includes only non-user-impacting changes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.10.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17, 21</p></td></tr></tbody></table>

## 0.1.0

**December 18, 2025**

### What’s New

This is a new connector.

> [!NOTE] OpenAI Connector is a beta connector that is subject to the Beta Services Terms at
> [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified
> Pilot Agreement if executed by Customer, and the Non-GA Gen AI and Non-GA Credit Consumption terms
> in the
> [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992).
> Use of this beta connector with external systems or services consumes
> [Mule messages](https://docs.mulesoft.com/usage-home/usage-metrics) and is at the Customer’s sole discretion.

For more information, see the [OpenAI Connector User Guide](https://docs.mulesoft.com/openai-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.10.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17, 21</p></td></tr></tbody></table>

## See Also

- [OpenAI Connector User Guide](https://docs.mulesoft.com/openai-connector/latest/)

- [OpenAI Connector Reference](https://docs.mulesoft.com/openai-connector/latest/openai-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
