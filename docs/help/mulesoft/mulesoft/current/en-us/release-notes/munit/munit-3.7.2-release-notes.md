---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7bd9c863894e006e83130de5bc2236a65894e775ce4e95d5b050fc6d9e608339
title: MUnit 3.7.2 Release Notes (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/munit/munit-3.7.2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/munit/munit-3.7.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2d8c862b34c76968e830d0a4acbff1961debd1813eb417df8d0f3595d053cf2d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# MUnit 3.7.2 Release Notes (Deprecated)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MUnit is a Mule application testing framework that enables you to build automated tests for your
integrations and APIs.

> [!IMPORTANT] MUnit 3.7.2 contains a dependency issue. Do not use this version. Use
> [MUnit 3.7.3](https://docs.mulesoft.com/release-notes/munit/munit-3.7.3-release-notes) instead.

## July 15, 2026

## What’s New

- Distinct MUnit and MUnit Maven Plugin Properties

  The `munit.runtimeVersion` property replaces the now-deprecated `runtimeVersion` property. The
  `runtimeVersion` property remains supported, and if you use it, MUnit displays a warning message
  indicating that it’s deprecated and that you must migrate to `munit.runtimeVersion`. For more
  information, see the [MUnit Maven Plugin](https://docs.mulesoft.com/munit/latest/munit-maven-plugin).

- MUnit 3.7.2 updates some dependencies to address reported security vulnerabilities.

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
