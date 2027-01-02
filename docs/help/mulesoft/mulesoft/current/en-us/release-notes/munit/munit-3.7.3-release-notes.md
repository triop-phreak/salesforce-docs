---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c12d839e7231e77347daafa1824fa457c504e9864d5bfbe2b63c87ee234a02c
title: MUnit 3.7.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/munit/munit-3.7.3-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/munit/munit-3.7.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f31f34cb25d25c5c11e30e844c1a6407f7896746796f266b30496708dd08750b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# MUnit 3.7.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MUnit is a Mule application testing framework that enables you to build automated tests for your
integrations and APIs.

## July 21, 2026

## What’s New

- MUnit 3.7.3 updates dependencies to fix a dependency issue introduced in
  [MUnit 3.7.2](https://docs.mulesoft.com/release-notes/munit/munit-3.7.2-release-notes). Use MUnit 3.7.3 instead of 3.7.2.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Maven</p></td><td><p>3.9.0 to 3.9.15</p></td></tr><tr><td><p>Mule runtime engine</p></td><td><p>4.3 and later* (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, 17, and 21</p></td></tr></tbody></table>

\* Compatibility includes support for the latest patch releases of Mule runtime 4.3 and later.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>httpcore5</code> dependency is updated to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23333305</p></div></div></td></tr><tr><td><div><div><p>The <code>plexus-utils</code> dependency is updated to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-22180688</p></div></div></td></tr><tr><td><div><div><p>The transitive <code>aircompressor</code> dependency is updated to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-21322135</p></div></div></td></tr><tr><td><div><div><p>Other MUnit dependencies are updated to their latest versions to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
