---
product: Release Notes
version: master
---

# MuleSoft WebCrawler Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for MuleSoft WebCrawler (MuleSoft WebCrawler Connector) is a highly customizable
web-crawling connector that enables you to crawl websites, retrieve content, and automate web
scraping processes within Mule flows. The connector is suited for gathering large-scale web data
efficiently, with helper operations for fine-tuned crawling such as targeting specific content types
and emitting referenced documents and images as Mule events. Use it to organize web data into
structured formats for knowledge extraction, AI applications, and downstream processing.

Guide: [MuleSoft WebCrawler Connector User Guide](../../mulesoft-webcrawler-connector/latest/)

## 1.0.3

**December 10, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>jsoup</code> library is upgraded to version 1.24.1.</p></li><li><p>The <code>selenium</code> library is upgraded to version 4.54.0.</p></li><li><p>The <code>opentelemetry</code> library is upgraded to version 1.68.0.</p></li></ul></div></div></td><td><div><div><p>W-25191809</p></div></div></td></tr></tbody></table>

## 1.0.2

**October 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>jsoup</code> library is upgraded to version 1.23.2.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.2-jre to address <code>CVE-2026-102554</code>.</p></li></ul></div></div></td><td><div><div><p>W-24134399, W-24300208, W-24423997</p></div></div></td></tr></tbody></table>

## 1.0.1

**September 20, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson</code> library is upgraded to version 2.22.2 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24134399</p></div></div></td></tr></tbody></table>

## 1.0.0

**July 29, 2026**

### What’s New

- This is a new connector.

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

For more information, see the
[MuleSoft WebCrawler Connector User Guide](../../mulesoft-webcrawler-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## See Also

- [MuleSoft WebCrawler Connector User Guide](../../mulesoft-webcrawler-connector/latest/)

- [MuleSoft WebCrawler Connector Reference](../../mulesoft-webcrawler-connector/latest/mulesoft-webcrawler-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
