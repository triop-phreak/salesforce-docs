---
product: Release Notes
version: master
---

# Einstein AI Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Einstein AI Connector enables developers to connect their MuleSoft applications to Large Language
Models (LLMs) via the Salesforce Einstein Trust Layer.

Guide: [Einstein AI Connector User Guide](../../einstein-ai-connector/latest/)

## 2.0.2

**December 17, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>org.bouncycastle</code> library is upgraded to version 1.87.</p></li><li><p>The <code>json</code> library is upgraded to version 20261213.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.23.1.</p></li><li><p>The <code>jackson-annotations</code> library is upgraded to version 2.23.</p></li><li><p>The <code>tika</code> library is upgraded to version 4.3.0.</p></li><li><p>The <code>jsoup</code> library is upgraded to version 1.24.1.</p></li></ul></div></div></td><td><div><div><p>W-25260648, W-25006056, W-24743336</p></div></div></td></tr></tbody></table>

## 2.0.1

**November 4, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>junrar</code> library is upgraded to version 8.1.2.</p></li><li><p>The <code>org.ow2.asm:asm</code> library is upgraded to version 9.11.1.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.4.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li></ul></div></div></td><td><div><div><p>W-24286530, W-24554317, W-24602319, W-24728105</p></div></div></td></tr></tbody></table>

## 2.0.0

**September 24, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- Document parsing now uses Apache Tika 4.0.0, instead of Apache Tika 2.9.4. Text extraction for
  some document types can differ from Einstein AI Connector 1.2.

- **File Type** and **Option Type** are now enumerations on
  [**Embedding Adhoc File Query**](../../einstein-ai-connector/latest/einstein-ai-connector-reference#EmbeddingAdhocFileQuery),
  [**Embedding Generate From File**](../../einstein-ai-connector/latest/einstein-ai-connector-reference#EmbeddingGenerateFromFile),
  and
  [**RAG Adhoc Load Document**](../../einstein-ai-connector/latest/einstein-ai-connector-reference#RagAdhocLoadDocument).
  The values are unchanged: `PDF`, `TEXT`, and `CSV` for **File Type**, and `FULL` and `PARAGRAPH`
  for **Option Type**.

For more information about how to upgrade, see
[Upgrading and Migrating Einstein AI Connector to 2.x](../../einstein-ai-connector/latest/einstein-ai-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>tika-core</code> and <code>tika-parsers-standard-package</code> libraries are upgraded to version 4.0.0.</p></li><li><p>The <code>org.bouncycastle</code> library is upgraded to version 1.86.</p></li><li><p>The <code>log4j</code> dependency is excluded.</p></li><li><p>The <code>junrar</code> library is upgraded to version 8.1.1.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>jsoup</code> library is upgraded to version 1.23.2.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li></ul></div></div></td><td><div><div><p>W-24255829</p></div></div></td></tr></tbody></table>

## 1.2.1

**August 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Messages</strong> field in the <strong>Chat generate from messages</strong> operation now supports DataSense, which provides schema support.</p></div></div></td><td><div><div><p>W-18939404</p></div></div></td></tr><tr><td><div><div><p>Einstein AI Connector now correctly parses scientific and large decimal numbers for toxicity responses.</p></div></div></td><td><div><div><p>W-19027006</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jacoco</code> library is upgraded to version 0.8.13.</p></li><li><p>The <code>org.apache.tika</code> library is upgraded to version 2.9.4.</p></li><li><p>The <code>munit.extensions.maven.plugin.version</code> library is upgraded to version 1.5.0.</p></li><li><p>The <code>munit.version</code> library is upgraded to version 3.4.0.</p></li><li><p>The <code>maven.surefire.version</code> library is upgraded to version 3.5.3.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>org.junit.jupiter</code> library is upgraded to version 5.13.4.</p></li><li><p>The <code>mockito-core</code> library is upgraded to version 4.11.0.</p></li></ul></div></div></td><td><div><div><p>W-19290719</p></div></div></td></tr></tbody></table>

## 1.2.0

**May 2, 2025**

### What’s New

- Transport Layer Security (TLS) configuration support is added.

- You can now configure an HTTP proxy for this connector.

- The **Read Timeout** and **Read Timeout Unit** parameters are supported at both the configuration
  and operation levels.

For more information, see
[Einstein AI Connector Reference](../../einstein-ai-connector/latest/einstein-ai-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.1

**March 19, 2025**

### What’s New

- Enhanced the connection validation step to verify that the appropriate Salesforce setup is
  complete.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>New <code>annotations</code> fields coming from the Einstein Trust Layer in the response output of operations are now processed correctly.</p></div></div></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

## 1.1.0

**March 10, 2025**

### What’s New

- Removed the **Chat Answer Prompt With Memory** operation to better align with Anypoint Platform
  best practices.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.0

**February 20, 2025**

### What’s New

- The open-source connector is now certified by MuleSoft and enhanced to adhere to development and
  security best practices.

- You can now use Einstein AI Connector with Anypoint Code Builder and Java 17.

- You can discover and import the connector from Anypoint Exchange directly into your IDE.

For more information, see the
[Einstein AI Connector User Guide](../../einstein-ai-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.9 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## See Also

- [Einstein AI Connector User Guide](../../einstein-ai-connector/latest/)

- [Einstein AI Connector Reference](../../einstein-ai-connector/latest/einstein-ai-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
