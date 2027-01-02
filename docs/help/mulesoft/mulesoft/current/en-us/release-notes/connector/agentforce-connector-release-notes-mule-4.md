---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d94399f09a791181ba4c34f8aea5711bd70f0b0e718240062aa434d07e20a09a
title: Agentforce Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/agentforce-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/agentforce-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4ebbfad11370b52d47c1377f264bd020601c224e1d0ce3a22cfbac0debeefde5
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Agentforce Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Agentforce Connector provides MuleSoft developers with the ability to seamlessly integrate with AI
agents running in Salesforce’s Agentforce platform.

Guide: [Agentforce Connector User Guide](https://docs.mulesoft.com/agentforce-connector/latest/)

## 1.3.1

**November 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>jackson-annotations</code> library is upgraded to version 2.23.</p></li><li><p>The <code>org.json</code> library is upgraded to version 20260522.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><div><div><p>W-24924589</p></div></div></td></tr></tbody></table>

## 1.3.0

**April 2, 2026**

### What’s New

- You can now use the new **Send Message (Sync)** operation instead of **Continue agent
  conversation** to return a structured JSON response that separates business data from metadata.
  The **Continue agent conversation** operation was deprecated because it supported a limited set of
  response types and returned only the text from the **Message** field.

- The **Start agent conversation** and **Send Message (Sync)** operations now support the **Agent
  Variables** field. Use this field to pass agent variables that provide additional context to the
  agent during a request.

- The connector now includes the `MS-AGENTFORCE:AGENT_API_ERROR` and
  `MS-AGENTFORCE:INVALID_CONNECTION` error types for all operations.

For more information, see
[Agentforce Connector Reference](https://docs.mulesoft.com/agentforce-connector/latest/agentforce-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.2.0

**September 26, 2025**

### What’s New

- The **Start agent conversation** and **Continue agent conversation** operations now return the new
  `collect` additional attribute in the response, providing access to more elements from the agent’s
  full payload.

- The new **Bypass User** field in the **Start agent conversation** operation now provides a
  mechanism to override the logged-in user’s permissions, allowing agents linked to Data Cloud
  content to use their own assigned user to access these assets.

For more information, see
[Agentforce Connector Reference](https://docs.mulesoft.com/agentforce-connector/latest/agentforce-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.0

**April 29, 2025**

### What’s New

- Transport Layer Security (TLS) configuration support is added.

- You can now configure an HTTP proxy for this connector.

- The **Read Timeout** and **Read Timeout Unit** parameters are supported at both the configuration
  and operation levels.

For more information, see
[Agentforce Connector Reference](https://docs.mulesoft.com/agentforce-connector/latest/agentforce-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.1

**March 10, 2025**

### What’s New

- Enhanced connector filtering mechanism is added to filter out Agentforce (Default) as these agents
  aren’t accessible via the API.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.0

**February 20, 2025**

### What’s New

This is a new connector.

For more information, see the [Agentforce Connector User Guide](https://docs.mulesoft.com/agentforce-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## See Also

- [Agentforce Connector User Guide](https://docs.mulesoft.com/agentforce-connector/latest/)

- [Agentforce Connector Reference](https://docs.mulesoft.com/agentforce-connector/latest/agentforce-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
