---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0cc34781ba74ccc21583f6256dbd164e48aa9a24d95322e489d91cbfc8047e1e
title: Amazon Bedrock Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/amazon-bedrock-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/amazon-bedrock-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 038609d1beb3140a49f3c7df1ed65ebf821e370b18ad005bb7c958b0b7f99bb1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Amazon Bedrock Connector Release Notes

Anypoint Connector for Amazon Bedrock (Amazon Bedrock Connector) provides seamless access to Amazon Bedrock, a fully managed service offering high-performing foundation models (FMs) from leading AI providers. The connector enables customers to invoke, evaluate, and integrate Bedrock models and operations within Mule flows, supporting use cases such as prompt-based inference, Retrieval-Augmented Generation (RAG), and agent-driven, multi-step workflows over enterprise data. While each model provider exposes different APIs and capabilities, the connector abstracts these differences and offers a unified, consistent interface to interact with all supported Bedrock models through MuleSoft.

Guide: [Amazon Bedrock Connector User Guide](https://docs.mulesoft.com/amazon-bedrock-connector/latest/)

## [](#1-1-0)1.1.0

**September 4, 2026**

### What’s New

- Amazon Bedrock Connector now supports Amazon Bedrock AgentCore, so you can build agentic AI applications with persistent memory and secure runtime invocation.
    
    For more information, see [Configuring AgentCore Operations](https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-agentcore-operations).
- You can now create, update, delete, retrieve, and list records in an AgentCore Memory resource by using the new [AgentCore - Batch Create Memory Records](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreBatchCreateMemoryRecords), [AgentCore - Batch Update Memory Records](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreBatchUpdateMemoryRecords), [AgentCore - Batch Delete Memory Records](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreBatchDeleteMemoryRecords), [AgentCore - Get Memory Record](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreGetMemoryRecord), [AgentCore - List Memory Records](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreListMemoryRecords), and [AgentCore - Retrieve Memory Records](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreRetrieveMemoryRecords) operations.
- You can now invoke a deployed AgentCore agent runtime and manage its sessions and credentials by using the new [AgentCore - Invoke Agent Runtime (Streaming)](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreInvokeAgentRuntime), [AgentCore - Invoke Agent Runtime As Bytes (Non Streaming)](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreInvokeAgentRuntimeAsBytes), [AgentCore - Stop Runtime Session](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreStopRuntimeSession), [AgentCore - Get Workload Access Token](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreGetWorkloadAccessToken), and [AgentCore - Get Resource API Key](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentcoreGetResourceApiKey) operations.
- The [CHAT Answer Prompt Streaming](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#ChatAnswerPromptStreaming) operation now supports the **Model Arn** field and [Attachments](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#ConverseAttachment). You can include images or documents with the text prompt. You can also supply a base-model, inference-profile, or application-inference-profile ARN in **Model Arn** instead of **Model Name**.
    
    For more information, see [Configuring Chat Operations](https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-chat-operations).
- The [AGENT Chat](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentChat) and [AGENT Chat Streaming (SSE)](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#AgentChatStreamingSse) operations now support the **Session Attributes** and **Prompt Session Attributes** fields. Use **Session Attributes** to pass key-value context that persists across the entire agent session. Use **Prompt Session Attributes** to pass key-value context that applies only to the current prompt and turn.
    
    For more information, see [Configuring Agent Operations](https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-agent-operations).
- The [EMBEDDING Adhoc Query](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference#EmbeddingAdhocQuery) operation now supports base64-encoded document content in the **Document Bytes** field. The **File Path** field is now optional. When both fields are set, **Document Bytes** takes precedence.
    
    For more information, see [Configuring Embedding Operations](https://docs.mulesoft.com/amazon-bedrock-connector/latest/configuring-embedding-operations).
- The **Region** field is removed from the **AGENT Define Prompt Template**, **CHAT Answer Prompt**, **CHAT Answer Prompt Streaming**, and **SENTIMENT Analyze** operations. Configure the AWS region by using the connection-level **Region Endpoint** field instead.
- The **Request Timeout Unit** field in the **AGENT Chat** and **AGENT Chat Streaming (SSE)** operations now also supports `NANOSECONDS`, `MICROSECONDS`, `HOURS`, and `DAYS`.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The AWS SDK version is upgraded to 2.54.12.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>log4j-slf4j-impl</code> library is upgraded to version 2.26.1.</p>
</li>
<li>
<p>The <code>tika-core</code> library is upgraded to version 3.3.2.</p>
</li>
<li>
<p>The <code>tika-parser-pdf-module</code> library is upgraded to version 3.3.2.</p>
</li>
<li>
<p>The <code>tika-parsers</code> library is upgraded to version 3.3.2.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23885800</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-2)1.0.2

**May 5, 2026**

### What’s New

- The **Model Name** field now supports all Claude 4 models, including `Claude 4 Opus`, `Claude 4 Sonnet`, `Claude 4 Haiku`, and `Claude Opus 4.7`.
- The connector automatically routes requests through the inference-profile ARN path for all Claude 4 models. It resolves and applies the necessary geographical prefixes (us., eu., apac., jp., au., and global.) to ensure compatible cross-region communication.
- The connector now automatically adjusts request payloads based on model requirements and filters restricted parameters for Claude Opus 4.7.
- The connector now handles extended-thinking content blocks from Claude 4 models. It automatically skips these internal blocks to return the final answer text to your Mule application.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

## [](#1-0-1)1.0.1

**March 12, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector no longer causes Mule flows to hang indefinitely or slow down other flows in the same application when the <strong>AGENT Chat Streaming (SSE)</strong> operation processes multiple concurrent requests simultaneously. Previously, a high number of concurrent streaming requests caused thread exhaustion, which affected the <strong>AGENT Chat Streaming (SSE)</strong> operation and all flows running in the same Mule application.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21245099</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**February 5, 2026**

### What’s New

This is a new connector.

For more information, see the [Amazon Bedrock Connector User Guide](https://docs.mulesoft.com/amazon-bedrock-connector/latest/).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Amazon Bedrock Connector User Guide](https://docs.mulesoft.com/amazon-bedrock-connector/latest/)
- [Amazon Bedrock Connector Reference](https://docs.mulesoft.com/amazon-bedrock-connector/latest/amazon-bedrock-connector-reference)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)