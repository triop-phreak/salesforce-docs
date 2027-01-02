---
product: Release Notes
version: master
---

# MUnit 3.7.2 Release Notes (Deprecated)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MUnit is a Mule application testing framework that enables you to build automated tests for your
integrations and APIs.

> [!IMPORTANT] MUnit 3.7.2 contains a dependency issue. Do not use this version. Use
> [MUnit 3.7.3](munit-3.7.3-release-notes) instead.

## July 15, 2026

## What’s New

- Distinct MUnit and MUnit Maven Plugin Properties

  The `munit.runtimeVersion` property replaces the now-deprecated `runtimeVersion` property. The
  `runtimeVersion` property remains supported, and if you use it, MUnit displays a warning message
  indicating that it’s deprecated and that you must migrate to `munit.runtimeVersion`. For more
  information, see the [MUnit Maven Plugin](../../munit/latest/munit-maven-plugin).

- MUnit 3.7.2 updates some dependencies to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Maven</p></td><td><p>3.9.0 to 3.9.15</p></td></tr><tr><td><p>Mule runtime engine</p></td><td><p>4.3 and later* (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, 17, and 21</p></td></tr></tbody></table>

\* Compatibility includes support for the latest patch releases of Mule runtime 4.3 and later.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>httpcore5</code> dependency is updated to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23333305</p></div></div></td></tr><tr><td><div><div><p>The <code>plexus-utils</code> dependency is updated to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-22180688</p></div></div></td></tr><tr><td><div><div><p>The transitive <code>aircompressor</code> dependency is updated to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-21322135</p></div></div></td></tr><tr><td><div><div><p>Other MUnit dependencies are updated to their latest versions to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## See Also

- [MUnit](../../munit/latest/)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
