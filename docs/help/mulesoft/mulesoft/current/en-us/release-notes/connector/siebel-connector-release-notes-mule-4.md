---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a213cd2eb3e3e5868e06d715e18004a3f8af7bde3c546a05b06250fa21d54431
title: Siebel Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/siebel-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/siebel-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aeb9659f57e8d19181fe4ad9229a942b4cb1838ff7115cc7b3f822420249afec
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Siebel Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

The Anypoint Connector for Siebel allows you to create connections to Oracle’s Siebel customer
relationship manager (CRM) from a Mule application.

The connector comprises three modules that together form a single connection to these objects:

- Oracle Siebel Business Objects: Create, update, upsert, query, and delete Siebel business
  components.

- Oracle Siebel Integration Objects: Create, update, upsert, query, delete, query page, execute, and
  synchronize Siebel integration objects.

- Oracle Siebel Business Services: Execute Siebel business services.

Guide: [Siebel Connector User Guide](https://docs.mulesoft.com/siebel-connector/latest/)

## 4.0.12

**September 20, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel Java Provider</p></td><td><p>10.0.0</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, IP20, IP21, and IP22</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 4.0.11

**August 30, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel Java Provider</p></td><td><p>10.0.0</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, IP20, IP21, and IP22</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23441724</p></div></div></td></tr></tbody></table>

## 4.0.10

**March 11, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel Java Provider</p></td><td><p>10.0.0</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, IP20, IP21, and IP22</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now throws connectivity errors when a connection timeout occurs.</p></div></div></td><td><div><div><p>W-17669266</p></div></div></td></tr></tbody></table>

## 4.0.9

**August 12, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel Java Provider</p></td><td><p>10.0.0</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, IP20, IP21, and IP22</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 4.0.8

**April 1, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel Java Provider</p></td><td><p>10.0.0</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, IP20, IP21, and IP22</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Removed the <code>atlantic-commons</code> dependency.</p></div></div></td><td><div><div><p>W-10889948</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>IP21 only: Metadata does not work for the <strong>Create Business Component</strong>, <strong>Query Business Components</strong>, and <strong>Update Business Component</strong> operations.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

## 4.0.7

**February 26, 2021**

### Compatibility

Siebel connector 4.0.7 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, and IP20</p></td></tr></tbody></table>

### Features

Configuration of Siebel load balancing is now supported. (SE-18970)

### Fixed Issues

The Siebel connectivity tests were fixed. (SE-18970)

## 4.0.6

**November 20, 2020**

### Compatibility

Siebel connector 4.0.6 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18, IP19, and IP20</p></td></tr></tbody></table>

### Features

The connector now supports Siebel IP20.

## 4.0.5

**September 2, 2020**

### Compatibility

Siebel connector 4.0.5 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18 and IP19</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the connector to work with IP19 instances that were set up with runtime repositories or
  development repositories. (SE-16821)

**November 5, 2019**

### Compatibility

Siebel connector 4.0.4 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18 and IP19</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the Siebel metadata for the Attachment object and the Business Integration Category.
  (CONN-3420)

### Features

You can now log all of the input and output from the SiebelDataBean.

## 4.0.3

**September 23, 2019**

### Compatibility

Siebel connector 4.0.3 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18 and IP19</p></td></tr></tbody></table>

### Fixed Issues

- Added a **Synchronized calls** checkbox in the configuration. Enable it if making multiple calls
  at the same time results in error messages from Siebel. (SE-13188)

## 4.0.2

**September 16, 2019**

### Compatibility

Siebel connector 4.0.2 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18 and IP19</p></td></tr></tbody></table>

### Fixed Issues

- Password was removed from the error popup when Test Connection failed. (CONN-2859)

## 4.0.1

**May 29, 2019**

### Compatibility

Siebel connector 4.0.1 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>IP18 and IP19</p></td></tr></tbody></table>

### Fixed Issues

- Metadata for Business Services was fixed. The connector now generates the correct metadata for
  lists of objects.

## 4.0.0

**November 18, 2017**

### Compatibility

Siebel connector 4.0.0 is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Siebel</p></td><td><p>8.1 and later</p></td></tr></tbody></table>

### Features

This connector now is a conglomerate of the previous 3 modules (Oracle Siebel Business Objects,
Oracle Siebel Integration Objects, Oracle Siebel Business Services).

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
