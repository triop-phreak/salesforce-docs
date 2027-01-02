---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3628bb410583d92a17d17ffbadb70c4d910c57c563200e30b34e28d86b8e8161
title: Google Sheets Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/google-sheets-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/google-sheets-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60c885ba08606ade985795459f161344006a28ef6a1135632b2c4d702fe7bb79
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Google Sheets Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Google Sheets (Google Sheets Connector) synchronizes data and automates
business processes between Google Sheets and third-party applications, either on-premises or in the
cloud.

Guide: [Google Sheets Connector User Guide](https://docs.mulesoft.com/google-sheets-connector/latest/)

## 1.1.16

**October 29, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now treats empty cell objects as blank cells when it reads sheet properties and row values, so those reads no longer fail or drop data.</p></div></div></td><td><div><div><p>W-20514220</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Jackson libraries are upgraded to version 2.22.3.</p></li><li><p>The <code>commons-beanutils</code> library is upgraded to version 1.11.0.</p></li><li><p>The <code>log4j-api</code> and <code>log4j-core</code> libraries are upgraded to version 2.26.1.</p></li></ul></div></div></td><td><div><div><p>W-24262985, W-24137088</p></div></div></td></tr></tbody></table>

## 1.1.15

**September 23, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Downloading the latest version of Google Sheets Connector in Anypoint Studio now works correctly.</p></div></div></td><td><div><div><p>W-16584319</p></div></div></td></tr></tbody></table>

## 1.1.14

**June 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now install Google Sheets Connector in Anypoint Studio as intended.</p></div></div></td><td><div><div><p>W-15970760</p></div></div></td></tr></tbody></table>

## 1.1.13

**April 26, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>When using the <strong>Columns To Monitor</strong> configuration in the <strong>Updated Row</strong> source to specify the column name, the connector no longer throws a <code>NullPointerException</code>.</p></div></div></td><td><div><div><p>W-15519418</p></div></div></td></tr></tbody></table>

## 1.1.12

**March 8, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.11

**July 31, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>If an authorization token is not available when starting a source, the source now reconnects as intended instead of stopping and disposing.</p></td><td><p>W-13661495</p></td></tr><tr><td><p>On early timeout, the connector no longer fails with a NullPointerException.</p></td><td><p>W-13601234</p></td></tr></tbody></table>

## 1.1.10

**March 9, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The overall stability and performance of the connector are improved.</p></td><td><p>W-12391993, W-12378442</p></td></tr></tbody></table>

## 1.1.9

**October 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>W-10887516, W-10933097, W-11719209</p></td></tr></tbody></table>

## 1.1.8

**March 30, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>W-10899109, W-10574328</p></td></tr></tbody></table>

## 1.1.7

**January 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>COCN-910</p></td></tr></tbody></table>

## 1.1.6

**January 13, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>COCN-894</p></td></tr></tbody></table>

## 1.1.5

**December 20, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>COCN-883</p></td></tr></tbody></table>

## 1.1.4

**December 15, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>SE-22770, COCN-747, COCN-742, COCN-718, COCN-622, COCN-575</p></td></tr></tbody></table>

## 1.1.3

**July 27, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

- The **Row Number** field type was changed from String to Number.

## 1.1.2

**July 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

The display names for the following operations were updated for simplicity:

<table><colgroup><col> <col></colgroup><thead><tr><th>Previous Name</th><th>New Name</th></tr></thead><tbody><tr><td><p>On New Row Listener</p></td><td><p>New Row</p></td></tr><tr><td><p>On Updated Row Listener</p></td><td><p>Updated Row</p></td></tr><tr><td><p>On New Spreadsheet Listener</p></td><td><p>New Spreadsheet</p></td></tr></tbody></table>

## 1.1.1

**March 22, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Fixed Issues

Attributes were removed from void operations.

## 1.1.0

**March 12, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Features

Added the Insert Data Option field to the Append Spreadsheets Values operation.

## 1.0.0

**March 8, 2021**

New connector

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK Version</p></td><td><p>1.8</p></td></tr></tbody></table>

### Features

For a list of supported configurations and operations, see the Google Sheets Connector Reference
Guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
