---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40e969ec5fa2e0c7186232da176dce499f0d5a1c7c9289a59d65edb7fb49ae0b
title: MUnit 3.7.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/munit/munit-3.7.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/munit/munit-3.7.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a474f68f32627687d7b3da8bafe2e03d833a310c855a5ac8fce5d7c6b1858513
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# MUnit 3.7.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MUnit is a Mule application testing framework that enables you to build automated tests for your
integrations and APIs.

## May 11, 2026

## What’s New

MUnit 3.7.1 updates some dependencies to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Maven</p></td><td><p>3.8.1 to 3.9.15</p></td></tr><tr><td><p>Mule runtime engine</p></td><td><p>4.3 and later* (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, 17, and 21</p></td></tr></tbody></table>

\* Compatibility includes support for the latest patch releases of Mule runtime 4.3 and later.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>avro</code> dependency is updated to address a reported vulnerability.</p></div></div></td><td><div><div><p>W-22194212</p></div></div></td></tr><tr><td><div><div><p>The <code>plexus-utils</code> dependency is updated to address a reported vulnerability.</p></div></div></td><td><div><div><p>W-22180688</p></div></div></td></tr><tr><td><div><div><p>The transitive <code>aircompressor</code> dependency is updated to address a reported vulnerability.</p></div></div></td><td><div><div><p>W-21322135</p></div></div></td></tr><tr><td><div><div><p>The <code>log4j</code> dependency is updated to address a reported vulnerability.</p></div></div></td><td><div><div><p>W-21562458</p></div></div></td></tr></tbody></table>

## See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
