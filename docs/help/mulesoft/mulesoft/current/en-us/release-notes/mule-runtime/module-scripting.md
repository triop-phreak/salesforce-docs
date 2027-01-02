---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b089b886dfd8828bde8ce7e9cdedff22f7df2b083730de7d03224056ad71ea9e
title: Scripting Module Release Notes for Mule 4
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-runtime/module-scripting.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-runtime/module-scripting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f25fdee96b89d25a8094cd0d7ba6150623131422c3a005aa3ded76c801a0cbe
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Scripting Module Release Notes for Mule 4

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category: Select

Scripting module executes custom logic written in a scripting language.

Guide: [Scripting Module User Guide](https://docs.mulesoft.com/scripting-module/latest/)

## 2.1.4

**September 25, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>NullPointerException</code> errors no longer occur when a flow that contains a <code>&lt;script:execute&gt;</code> operation is invoked concurrently for the first time.</p></div></div></td><td><div><div><p>W-24088176</p></div></div></td></tr><tr><td><div><div><p>The <code>io.projectreactor:reactor-core</code> library is upgraded to version 3.8.7 to address the <code>CVE-2026-47857</code> security vulnerability.</p></div></div></td><td><div><div><p>W-24277557</p></div></div></td></tr></tbody></table>

## 2.1.3

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.1.2

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jruby</code> library is upgraded to version 9.4.15.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li></ul></div></div></td><td><div><div><p>W-23657171</p></div></div></td></tr></tbody></table>

## 2.1.1

**June 5, 2024**

### What’s New

- The GraalVM JS libraries are removed from the scripting module to reduce its size. You must now
  provide those libraries yourself.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.1.0

**December 14, 2023**

### What’s New

- This connector is now compatible with Java 17.

- GraalVM JS libraries added 20MB+ size.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.4

**October 31, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Memory leak no longer occurs when using Groovy after multiple re-deployments.</p></div></div></td><td><div><div><p>W-12691090</p></div></div></td></tr></tbody></table>

## 2.0.3

**September 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Scripting engine ECMAScript not found error no longer occurs.</p></div></div></td><td><div><div><p>W-11619477</p></div></div></td></tr></tbody></table>

## 2.0.2

**August 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed multiple vulnerabilities and removed unnecessary dependencies. Scripting module now uses external libraries instead.</p></div></div></td><td><div><div><p>W-11472915</p></div></div></td></tr></tbody></table>

## 2.0.1 (Deprecated)

**March 17, 2022**

This version is deprecated. All of the features and fixed issues for this version are in version
2.0.2.

## 2.0.0

**June 29, 2020**

### Minimum Mule Version

**Mule 4.2.0**

### New Features and Enhancements

Scripting Module does not bundles anymore scripting engines which drastically reduces the size of
Mule applications. Streams are now correctly injected into the script avoiding the injection of
internal MuleSoft classes.

### Fixed Issues

- The usage of Scripting Module increase drastically the size of Mule applications.

## 1.1.7

**April 17, 2020**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

None.

### Fixed Issues

- Upgraded JRuby dependency to 9.2.11.1.

- Upgraded Jython dependency to 2.7.2.

- Upgraded Reactor dependency to 3.2.3.

- Updated connectors-parent version to 1.1.7 (MULE-18198)

- Updated MUnit version to the latest release (MULE-17301)

## 1.1.6

**April 11, 2019**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

None.

### Fixed Issues

- Upgraded JRuby dependency to 9.2.7.0. (MULE-16706)

- Upgraded Reactor dependency to 3.2.8. (MULE-16706)

- Upgraded Groovy dependency to 2.4.16. (MULE-16706)

## 1.1.5

**April 8, 2019**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

None.

### Fixed Issues

- Upgraded JRuby dependency to 9.2.6.0. (MULE-16673)

- Upgraded Reactor dependency to 3.2.6. (MULE-16189)

## 1.1.4

**January 31, 2019**

### Minimum Mule Version

**Mule 4.1.1**

### New Features and Enhancements

N/A

### Fixed Issues

- Scripting Module propagates the input payload MimeType as the output payload MimeType.
  (MULE-15640)

- Improve Static Metadata. (MULE-14951)

- Upgrade Groovy to 2.4.15. (MULE-14926)

## 1.1.3

**July 12, 2018**

### Minimum Mule Version

**Mule 4.1.0**

### New Features and Enhancements

N/A

### Fixed Issues

- Scripting checks registry on each execution. (MULE-15294)

- Race condition in Scripting module initialization. (MULE-15339)

## 1.1.2

**May 7, 2018**

### Minimum Mule Version

**Mule 4.0.0**

### New Features and Enhancements

This release includes the following enhancements, changes, and fixes:

- Improves processing by changing execution type from CPU\_LITE to CPU\_INTENSIVE.

- Improves context variables binding by only exposing compatibility related ones when such plugin is
  present.

### Fixed Issues

- Thread type to be used by scripting component must be CPU\_INTENSIVE. (MULE-14720)

- Limit DW message binding context attribute exposure. (MULE-13297)

## 1.1.1

**March 15, 2018**

### Minimum Mule Version

**Mule 4.0.0**

### New Features and Enhancements

This release includes the following library upgrade:

- JRuby to version 9.1.16.0.

### Fixed Issues

- Upgrade jruby-stdlib to 9.1.16.0. (MULE-14639)

## 1.1.0

**Jan 23, 2018**

### Minimum Mule Version

**Mule 4.0.0**

### New Features and Enhancements

Initial release.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
