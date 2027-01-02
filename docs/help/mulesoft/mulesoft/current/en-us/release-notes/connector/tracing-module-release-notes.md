---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58bba742aae4ea109a6a87d1989f80fb6e0f15858d6e0616a32032727c0c5c19
title: Tracing Module Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/tracing-module-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/tracing-module-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02fe840d8407a41e6212490a8df125f6f5a9516b3e9ca80fa7a43e29d31ec51b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Tracing Module Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Tracing module enables you to enhance your logs by adding, removing, and clearing all variables from
the logging context for a given Mule event. It also enables you to modify the correlation ID during
flow execution and add custom attributes to a transaction’s root span.

Guide: [Tracing Module User Guide](https://docs.mulesoft.com/tracing-module/latest/)

## 1.3.0

**October 6, 2026**

### What’s New

- The new Add Root Span Attributes operation (`<tracing:add-root-span-attributes>`) adds custom
  attributes to the root span of the current transaction. This operation requires Mule runtime 4.13
  or later and has no effect on earlier runtime versions. For more information, see
  [Add Custom Attributes to the Root Span with Tracing Module](https://docs.mulesoft.com/tracing-module/latest/tracing-module-add-root-span-attributes).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.2.1

**May 7, 2026**

### What’s New

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The plugins used for packaging are updated to fix a connector metadata generation issue related to Java 17 compatibility.</p></td><td><p>W-21748187</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.2.0

**November 20, 2024**

### What’s New

- This release includes performance enhancements.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.0

**January 10, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.0

**October 5, 2021**

### What’s New

New connector.

For a list of supported configurations and operations, refer to the Tracing module Reference Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 and later</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
