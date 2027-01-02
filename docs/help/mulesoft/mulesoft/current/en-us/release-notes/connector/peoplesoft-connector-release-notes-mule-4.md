---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 270dd7fd8e36c47d1a60699ffe8e9745032f3eda49a44c352834142dc352c8ec
title: Oracle PeopleSoft Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/peoplesoft-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/peoplesoft-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20479dbb448338a5ad8eb8a2a7ed1f358056b8529f213f969aac35fb53ca4cd7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Oracle PeopleSoft Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Oracle PeopleSoft (PeopleSoft Connector) provides real-time connectivity to
query and update any Oracle PeopleSoft module using a common integration interface known as the
Component Interface.

Guide: [Oracle PeopleSoft Connector](https://docs.mulesoft.com/peoplesoft-connector/latest/)  
Reference: [Oracle PeopleSoft Connector Reference](https://docs.mulesoft.com/peoplesoft-connector/latest/peoplesoft-connector-reference)

## 3.1.15

**December 10, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-25191777</p></div></div></td></tr></tbody></table>

## 3.1.14

**November 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>byte-buddy</code> library is upgraded to version 1.18.17.</p></li></ul></div></div></td><td><div><div><p>W-24423997, W-24969381</p></div></div></td></tr></tbody></table>

## 3.1.13

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 3.1.12

**August 30, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.6.0-jre.</p></li><li><p>The <code>google-gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>byte-buddy</code> library is upgraded to version 1.18.11-jdk5.</p></li></ul></div></div></td><td><div><div><p>W-23657993</p></div></div></td></tr></tbody></table>

## 3.1.11

**February 1, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.19.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>byte-buddy</code> library is upgraded to version 1.17.7.</p></li><li><p>The <code>google-gson</code> library is upgraded to version 2.13.2.</p></li></ul></div></div></td><td><div><div><p>W-20970559</p></div></div></td></tr></tbody></table>

## 3.1.10

**November 20, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>apache-common</code> library is upgraded to version 3.18.0.</p></li><li><p>The <code>google-guava</code> library is upgraded to version 33.4.8-android.</p></li><li><p>The <code>google-gson</code> library is upgraded to version 2.12.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.15.0.</p></li></ul></div></div></td><td><div><div><p>W-19467714</p></div></div></td></tr></tbody></table>

## 3.1.9

**October 25, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 3.1.8

**February 27, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer fails with an issue when used with Anypoint Studio 7.15.0.</p></div></div></td><td><div><div><p>W-14437636</p></div></div></td></tr></tbody></table>

## 3.1.7

**December 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Made the product language more inclusive.</p></div></div></td><td><div><div><p>CONN-9477</p></div></div></td></tr></tbody></table>

## 3.1.6

**November 23, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed security vulnerabilities.</p></div></div></td><td><div><div><p>CONN-9294</p></div></div></td></tr></tbody></table>

## 3.1.5

**December 28, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr></tbody></table>

### Fixed Issues

- Fixed security vulnerabilities. (CONN-7302)

## 3.1.4

**April 28, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02 to 8.58.04</p></td></tr></tbody></table>

### Fixed Issues

- Updated connector with new Munit dependencies. (CONN-4646)

- Fixed security vulnerabilities. (CONN-5595)

### Features

The connector now supports PeopleTools 8.58.

## 3.1.3

**December 3, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02</p></td></tr></tbody></table>

### Features

The Update User Profile ID Type operation was added to update the `IdType` attribute of an existing
user profile. (CONN-3809)

### Fixed Issues

- Fixed `RouteControlProfile is required` error when a USER\_PROFILE is created. (CONN-3807)

- Fixed `IDType is required` error when a USER\_PROFILE is created. (CONN-3808)

## 3.1.2

**November 7, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02</p></td></tr></tbody></table>

### Features

None

### Fixed Issues

The `peoplesoft.psjoa` dependency scope was declared as provided, and was added as a shared library
for the execution of MUnit.

## 3.1.1

**November 6, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02</p></td></tr></tbody></table>

### Features

You can now log the request and response with Oracle PeopleSoft. To implement, add a logger of the
class `org.mule.modules.peoplesoft.extension.internal.service.PeopleSoftServiceImpl` at DEBUG level
to the log4j2.xml file of the Mule app:

```xml
<AsyncLogger
  name="org.mule.modules.peoplesoft.extension.internal.service.PeopleSoftServiceImpl"
  level="DEBUG"
  additivity="false">
```

### Fixed Issues

None

## 3.1.0

**October 21, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02</p></td></tr></tbody></table>

### Features

You can now customize the `dateTime` format for the connector. The default value is
`MM/dd/yyyy K:mm:ssa`.

### Fixed Issues

You can now use a different `dateTime` format than the default. This allows the connector to work
when the format has been changed in the server. (SE-13355)

## 3.0.0

**November 18, 2017**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>PeopleSoft</p></td><td><p>9.2</p></td></tr><tr><td><p>PeopleTools</p></td><td><p>8.53.02</p></td></tr></tbody></table>

### Features

This version is compatible with Mule 4.0.0.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
