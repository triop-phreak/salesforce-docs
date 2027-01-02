---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f3b8a58dfb5bad22c0f1fe74f87bcc53eb6415ff77b8d5d6bca82f9ac685c5cd
title: MUnit 3.7.4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/munit/munit-3.7.4-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/munit/munit-3.7.4-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3186703033e9c49d4bd14eb6d6e39067f9c63a131042a9a823112d8d9be0287f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# MUnit 3.7.4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MUnit is a Mule application testing framework that enables you to build automated tests for your
integrations and APIs.

## September 1, 2026

## What’s New

- MUnit 3.7.4 updates some dependencies to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Maven</p></td><td><p>3.9.0 to 3.9.15</p></td></tr><tr><td><p>Mule runtime engine</p></td><td><p>4.3 and later* (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, 17, and 21</p></td></tr></tbody></table>

\* Compatibility includes support for the latest patch releases of Mule runtime 4.3 and later.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jsoup</code> dependency is updated to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-23887272</p></div></div></td></tr><tr><td><div><div><p>Quarantined MuleSoft dependencies are updated to address a reported security vulnerability and a missing license.</p></div></div></td><td><div><div><p>W-23799750</p></div></div></td></tr><tr><td><div><div><p>MUnit artifacts now declare the MuleSoft MSA license as expected.</p></div></div></td><td><div><div><p>W-23799718</p></div></div></td></tr><tr><td><div><div><p>The <code>munit-jfr-default</code> module is updated to address a reported issue.</p></div></div></td><td><div><div><p>W-20926401</p></div></div></td></tr><tr><td><div><div><p>Other MUnit dependencies are updated to their latest versions to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## See Also

- [MUnit](https://docs.mulesoft.com/munit/latest/)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
