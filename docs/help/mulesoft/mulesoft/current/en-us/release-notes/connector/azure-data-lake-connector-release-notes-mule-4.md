---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c5250da08b118bf5c93ea9b94c89ad533e2b550d0569d74b0df91a03f65a6d94
title: Azure Data Lake Storage Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/azure-data-lake-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/azure-data-lake-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8931816c52d42a4670f1f340b4240472bbc7a95ac4c4a5b1cbb6ead6e3b8d62
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Azure Data Lake Storage Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Azure Data Lake Storage Gen 2 (Azure Data Lake Storage Connector) provides
access to standard Azure Data Lake Storage Gen 2 operations using Anypoint Platform.

Guide:
[Azure Data Lake Storage Connector User Guide](https://docs.mulesoft.com/azure-data-lake-storage-connector/latest/)

## 1.0.11

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.10

**August 21, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>azure-storage-common</code> library is upgraded to version 12.34.0.</p></li><li><p>The <code>jackson-bom</code> library is upgraded to version 2.22.1.</p></li></ul></div></div></td><td><p>W-23441613</p></td></tr></tbody></table>

## 1.0.9

**June 17, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>azure-storage-common</code> library is upgraded to version 12.33.0.</p></li><li><p>The <code>jackson-bom</code> library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><p>W-22940826</p></td></tr></tbody></table>

## 1.0.8

**December 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address the <code>CVE-2025-48924</code> security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>azure-storage-common</code> library is upgraded to version 12.31.0.</p></li></ul></div></div></td><td><p>W-20620713</p></td></tr></tbody></table>

## 1.0.7

**June 12, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Position</strong> field in the <strong>Update Path</strong> operation is now optional and has a default value of 0.</p></td><td><p>W-18704735</p></td></tr></tbody></table>

## 1.0.6

**March 31, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release includes general security fixes.</p></td><td><p>W-18060809</p></td></tr></tbody></table>

## 1.0.5

**June 25, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In the <strong>Update Path</strong> operation, the data types of the <strong>Position</strong> and <strong>Content Length</strong> fields are updated from <code>Integer</code> to <code>Long</code>.</p></td><td><p>W-15989274</p></td></tr></tbody></table>

## 1.0.4

**January 11, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.3

**October 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The jackson-databind transitive dependency is excluded to address reported security vulnerabilities.</p></td><td><p>W-11853399</p></td></tr></tbody></table>

## 1.0.2

**April 20, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr></tbody></table>

- Fixed reported security issues.

## 1.0.1

**January 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr></tbody></table>

- Fixed security issues.

## 1.0.0

**October 29, 2020**

New release

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr></tbody></table>

For a list of supported configurations and operations, see the Azure Data Lake Storage Connector
Reference Guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
