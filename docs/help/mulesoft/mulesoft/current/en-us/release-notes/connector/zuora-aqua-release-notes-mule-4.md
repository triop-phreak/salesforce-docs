---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d1b2309595a928bc211caf6099b69c8597f9a43feabc14a31762e4e8229f572c
title: Zuora AQuA Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/zuora-aqua-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/zuora-aqua-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cbc28e7dc8bd60e46a2c5e4a8d29a57539e04bb6ad16807d6b74fc7c241aa84
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Zuora AQuA Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Zuora AQuA (Zuora AQuA Connector) enables you to connect to the Zuora
platform and use all of the operations provided by the Zuora AQuA API.

Guide: [Zuora AQuA Connector User Guide](https://docs.mulesoft.com/zuora-aqua-connector/latest/)

## 1.0.21

**December 15, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson</code> library is upgraded to version 2.23.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-25299462, W-25191807</p></div></div></td></tr></tbody></table>

## 1.0.20

**December 8, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p></li></ul></div></div></td><td><div><div><p>W-24602595, W-24708338, W-24922149</p></div></div></td></tr></tbody></table>

## 1.0.19

**October 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p></li></ul></div></div></td><td><div><div><p>W-24134322</p></div></div></td></tr></tbody></table>

## 1.0.18

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.17

**August 14, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>org.json</code> library is upgraded to version 20260719.</p></li><li><p>The <code>log4j-slf4j-impl</code> library is upgraded to version 2.26.1.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><div><div><p>W-23441687</p></div></div></td></tr></tbody></table>

## 1.0.16

**July 22, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-databind</code> library is upgraded to version 2.22.1 to fix reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23467611</p></div></div></td></tr></tbody></table>

## 1.0.15

**June 26, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now deploys successfully with all required classes and packages included in the Mule plugin JAR, preventing deployment and production runtime failures.</p></div></div></td><td><div><div><p>W-23150920</p></div></div></td></tr></tbody></table>

## 1.0.14 (Deprecated)

**June 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>aspectj</code> library is upgraded to version 1.9.25.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-22941391</p></div></div></td></tr></tbody></table>

## 1.0.13

**January 31, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>log4j-slf4j</code> library is upgraded to version 2.25.3.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.12.0.</p></li></ul></div></div></td><td><div><div><p>W-20970548</p></div></div></td></tr></tbody></table>

## 1.0.12

**August 16, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer hangs while trying to process a failing payload.</p></div></div></td><td><div><div><p>W-17497908</p></div></div></td></tr></tbody></table>

## 1.0.11

**March 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.0.10

**October 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853425</p></div></div></td></tr></tbody></table>

## 1.0.9

**April 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p></div></div></td><td><div><div><p>W-10920470</p></div></div></td></tr></tbody></table>

## 1.0.8

**January 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9806</p></div></div></td></tr></tbody></table>

## 1.0.7

**December 22, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9678</p></div></div></td></tr></tbody></table>

## 1.0.6

**December 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9572</p></div></div></td></tr></tbody></table>

## 1.0.5

**November 18, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9288</p></div></div></td></tr></tbody></table>

## 1.0.4

**February 17, 2021**

### Compatibility

Zuora AQuA Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

The connector could not be used in the same flow as other REST-SDK based connectors. (CONN-7583)

## 1.0.3

**November 10, 2020**

### Compatibility

Zuora AQuA Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the only security vulnerability.

## 1.0.2

**June 3, 2020**

### Compatibility

Zuora AQuA Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed a recently reported security vulnerability.

## 1.0.1

**May 4, 2020**

### Compatibility

Zuora AQuA Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr></tbody></table>

### Fixed Issues

- Upgraded the File Connector version to 1.3.2 to fix a dependency-related vulnerability.
  (CONN-5802)

- Upgraded the MUnit version to 2.2.4.

## 1.0.0

**January 15, 2020**

### Compatibility

Zuora AQuA Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Zuora</p></td><td><p>R249</p></td></tr></tbody></table>

### Features

Zuora AQuA Connector is fully integrated with the latest AQuA REST API version.

- The added operations are:

  - Get Last Job Completed - Returns the details of the last completed job.

  - Delete a Running Job - Deletes the current job, only if the job is not complete. If the job is
    complete, an error is thrown.

  - Export Deleted Data - Submits a request to export deleted records.

  - Get job Results - Retrieves an aggregate query using the Job ID.

  - Get Results Files - This REST API retrieves the results in the specified file format.

  - Post Query or Export Deleted Data - After a job is created, the ID of the job is stored in the
    Object Store, which makes the ID available for a Source.

- There is a Source, which searches for a job ID in a given object store and periodically polls for
  the status of the jobs retrieved from the object store and returns the results of the completed
  jobs.

- The AQuA Source has cluster support by default.

- A default back pressure mechanism from Mule runtime engine is used for the Zuora AQuA Source.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
