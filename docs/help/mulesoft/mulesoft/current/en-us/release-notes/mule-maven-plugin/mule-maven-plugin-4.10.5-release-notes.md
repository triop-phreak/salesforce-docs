---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a72f185e5eb042c812d49b09ac29b79633088ca79cd5178c174428bb6ef03094
title: Mule Maven Plugin 4.10.5 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.5-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.10.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 885edd5e58c3c08e352a55b7496549af84a2c59d1fdcd64ccbecf6ebc6052c1d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.10.5 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Mule Maven plugin to integrate the packaging and deployment of your Mule applications with
your Maven lifecycle.

Mule Maven Plugin 4.10.5 implements all security updates and bug fixes from 4.10.4.

## December 15, 2026

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple macOS X 10.15.0+

- Linux (tested on Ubuntu 22)

- Java 8, 11, 17, and 21

- Maven 3.9.0 to 3.10.0

> [!NOTE] Mule Maven plugin supports Java 8, 11, 17, and 21. The `minMuleVersion` specified in your
> Mule application must be compatible with the Java version used to run the plugin.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Mule Maven plugin no longer sets the first domain of the target as the <code>publicUrl</code> when <code>generateDefaultPublicUrl</code> is set to <code>false</code> in Runtime Fabric and CloudHub 2.0 deployments. Previously, when <code>http/inbound/publicUrl</code> wasn’t configured, the plugin always set the first domain of the target as the <code>publicUrl</code>, even when <code>generateDefaultPublicUrl</code> was set to <code>false</code>.</p></td><td><p>W-25087194</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
