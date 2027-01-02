---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58c99147c6b5fe438ca0afe6410647ef7241cfd219ab33767a632a17dc7b8775
title: Microsoft Windows PowerShell Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/microsoft-powershell-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/microsoft-powershell-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ef1b94cf69b82aa947a3ad2b76e0c30dd3afbcf475308960f3fb8bdbd3c3b09
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Microsoft Windows PowerShell Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Windows PowerShell (PowerShell Connector) is a Windows command line
shell for system administrators. Windows PowerShell includes an interactive prompt and a scripting
environment that can be used independently or together.

Guide: [Microsoft PowerShell Connector User Guide](https://docs.mulesoft.com/windows-powershell-connector/latest/)

## 2.1.5

**September 18, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Java SSH Client JSch</p></td><td><p>v0.1.54</p></td></tr></tbody></table>

## 2.1.4

**August 28, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Java SSH Client JSch</p></td><td><p>v0.1.54</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>commons-io</code> library is upgraded to version 2.22.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23441719</p></div></div></td></tr></tbody></table>

## 2.1.3

**January 30, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Java SSH Client JSch</p></td><td><p>v0.1.54</p></td></tr></tbody></table>

## 2.1.2

**February 2, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java SSH Client JSch</p></td><td><p>v0.1.54</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Removed the Atlantic Commons dependency.</p></div></div></td><td><div><div><p>CONN-10040</p></div></div></td></tr></tbody></table>

## 2.1.1

**July 22, 2021**

### Compatibility

The PowerShell Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 2.1.0

**April 28, 2021**

### Compatibility

The PowerShell Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Fixed Issues

- Uncaught exception did not throw an error. (SE-20198)

### Features

- Added two new operations that mimic the functionality of the existing operations, **Execute
  command** and **Execute script file**, but also throw Mule exceptions if the execution of the
  PowerShell script file or command failed.

## 2.0.2

**May 8, 2020**

### Compatibility

The PowerShell Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed reported vulnerability issues. (CONN-6025)

## 2.0.1

**June 13, 2019**

### Compatibility

The PowerShell Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Fixed Issues

- PowerShell error stopped logging anything on the console. (SE-11546)

## 2.0.0

**January 27, 2018**

### Compatibility

The PowerShell Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Features

- PowerShell Connector is built with the new AnyPoint SDK v1.0.1-SNAPSHOT.

- PowerShell Connector also works with Linux-based Ubuntu systems.

- You can execute commands and scripts on Windows and Linux machines.

- You can run commands and scripts on remote machines.

- The following operations are supported:

  - ExecuteScriptFile - Executes Script file on remote machine or local machine based on given
    configuration.

  - ExecuteCommand - Executes command on remote machine or local machine based on given
    configuration.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
