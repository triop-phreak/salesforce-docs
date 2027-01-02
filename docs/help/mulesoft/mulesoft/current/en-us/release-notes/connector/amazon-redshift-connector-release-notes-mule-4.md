---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa3217fd52f933bf264e73642d00ccc7a5b89b3f1501732a834ac268f13118e0
title: Amazon Redshift Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/amazon-redshift-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/amazon-redshift-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c032cc48a5250b50a81399fa404e5e1eed35b282e7ad90dc49de5dca89695fd8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Amazon Redshift Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category: Select

Amazon Redshift is a fast, fully managed cloud data warehouse that makes it simple and
cost-effective to analyze all your data using standard SQL and your existing Business Intelligence
(BI) tools.

Anypoint Connector for Amazon Redshift enables you to securely read data from, or write data to
Amazon Redshift. Amazon Redshift objects can be used as sources and targets in data synchronization
tasks, mappings, and so on. The connector enables you to move data from any data source to Amazon
Redshift.

Guide: [Amazon Redshift Connector User Guide](https://docs.mulesoft.com/amazon-redshift-connector/latest/)

## 1.3.0

**December 16, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

- You can now set **Try Default AWSCredentials Provider Chain** to `true` on an IAM connection to
  obtain AWS credentials from the default AWS credentials provider chain, including environment
  variables, a shared credentials file, and container or instance roles. The field defaults to
  `false`, so existing IAM connections keep using the configured access key and secret key. **Access
  Key** and **Secret Key** remain required, and the connector does not use them when the field is
  `true`. If you also configure **Role**, the connector uses credentials from that chain to call AWS
  STS and assume the role.

  For more information, see
  [IAM Connection](https://docs.mulesoft.com/amazon-redshift-connector/latest/amazon-redshift-connector-reference#Config_IamConnection).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>v2.59.15</p></td></tr><tr><td><p>Amazon Redshift JDBC driver</p></td><td><p>v2.3.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK is upgraded to version 2.59.15.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.22.Final.</p></li><li><p>The <code>jackson-databind</code> and <code>jackson-core</code> libraries are upgraded to version 2.23.1.</p></li></ul></div></div></td><td><p>W-3300013</p></td></tr></tbody></table>

## 1.2.5

**November 18, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>v2.59.2</p></td></tr><tr><td><p>Amazon Redshift JDBC driver</p></td><td><p>v2.3.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK is upgraded to version 2.59.2.</p></li><li><p>The Amazon Redshift JDBC driver version is upgraded to version 2.3.0.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.21.Final.</p></li><li><p>The <code>jackson-databind</code> and <code>jackson-core</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>modelmapper</code> library is upgraded to version 3.2.8.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-collections</code> library is upgraded to version 4.6.0.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>spotbugs-annotations</code> library is upgraded to version 4.10.5.</p></li></ul></div></div></td><td><p>W-24924589, W-24504335, W-24161125</p></td></tr></tbody></table>

## 1.2.4

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.50.3</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.2.7</p></td></tr></tbody></table>

## 1.2.3

**August 5, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.50.3</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.2.7</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Amazon Java SDK is upgraded to version 2.50.3.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.1.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.16.Final.</p></li><li><p>The <code>log4j</code> library is upgraded to version 2.26.1.</p></li></ul></div></div></td><td><p>W-23657986</p></td></tr></tbody></table>

## 1.2.2

**June 28, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.40.16</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.2.7</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities and improve stability:</p></div><div><ul><li><p>The <code>jackson</code> and <code>jackson-core</code> libraries are upgraded to version 2.22.0.</p></li><li><p>The <code>log4j</code> library is upgraded to version 2.26.0.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.15.Final.</p></li><li><p>The <code>modelmapper</code> library is upgraded to version 3.2.6.</p></li><li><p>Amazon Redshift JDBC driver version is upgraded from 2.1.0.8 to 2.2.7.</p></li></ul></div></div></td><td><p>W-22899476</p></td></tr></tbody></table>

## 1.2.1

**April 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.40.16</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>netty</code> library is upgraded to version 4.2.12.Final.</p></li><li><p>The <code>log4j</code> library is upgraded to version 2.25.4.</p></li></ul></div></div></td><td><p>W-21919400</p></td></tr></tbody></table>

## 1.2.0

**January 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.40.16</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Added general security fixes.</p></div></div></td><td><p>W-20787440</p></td></tr></tbody></table>

## 1.1.2

**January 6, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.40.16</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.40.16.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.9.Final.</p></li></ul></div></div></td><td><p>W-19578805</p></td></tr></tbody></table>

## 1.1.1

**May 13, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.31.16</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Amazon Java SDK is upgraded to version 2.31.16.</p></td><td><p>W-18242119</p></td></tr><tr><td><p>The <code>mule-db-client</code> dependency is upgraded to version 1.6.18 to address reported security vulnerabilities.</p></td><td><p>W-18366828</p></td></tr></tbody></table>

## 1.1.0

**February 18, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.16.44</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release includes general security fixes.</p></td><td><p>W-16957755</p></td></tr><tr><td><p>The IAM connection type now includes the optional <strong>Custom STS Endpoint</strong> field.</p></td><td><p>W-15672469</p></td></tr></tbody></table>

## 1.0.10

**March 21, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.16.44</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.26</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Amazon Redshift Connector now supports Java 17.</p></td><td><p>W-15194361</p></td></tr><tr><td><p>Amazon Redshift JDBC driver version is upgraded from 2.1.0.1 to 2.1.0.26.</p></td><td><p>W-15194361</p></td></tr></tbody></table>

## 1.0.9

**January 29, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.16.44</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The netty-codec-http2 library is upgraded to version 4.1.100.Final to address reported security vulnerabilities.</p></td><td><p>W-14462872</p></td></tr><tr><td><p>The jackson-core library is upgraded to version 2.15.2 to address reported security vulnerabilities.</p></td><td><p>W-14462878</p></td></tr></tbody></table>

## 1.0.8

**June 7, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Amazon Java SDK for Redshift</p></td><td><p>v2.16.44</p></td></tr><tr><td><p>JDBC for Amazon Redshift</p></td><td><p>v2.1.0.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.15.0</code>.</p></td><td><p>W-12665858</p></td></tr><tr><td><p>The Netty Code library is upgraded from <code>netty-codec:4.1.77.Final</code> to <code>netty-codec:4.1.92.Final</code>.</p></td><td><p>W-12665453</p></td></tr></tbody></table>

## 1.0.7

**October 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Amazon Java SDK for redshift</p></td><td><p>v2.16.44</p></td></tr><tr><td><p>JDBC for Amazon redshift</p></td><td><p>v2.1.0.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix reported security vulnerabilities.</p></td><td><p>W-11853411</p></td></tr></tbody></table>

## 1.0.6

**October 9, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The domain name of the endpoint for available China regions is now correct.</p></td><td><p>W-11796745</p></td></tr></tbody></table>

## 1.0.5

**June 2, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Netty Common library from <code>io.netty:netty-common:4.1.71.Final</code> to <code>io.netty:netty-common:4.1.77.Final</code>.</p></td><td><p>W-11124603</p></td></tr></tbody></table>

## 1.0.4

**April 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></td><td><p>W-10920455</p></td></tr></tbody></table>

## 1.0.3

**January 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></td><td><p>CONN-9811</p></td></tr></tbody></table>

## 1.0.2

**December 15, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the <code>io.netty.codec</code> library.</p></td><td><p>CONN-9556</p></td></tr><tr><td><p>Upgraded library dependencies.</p></td><td><p>N/A</p></td></tr></tbody></table>

## 1.0.1

**July 19, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

- Stopped using a vulnerable dependency. (CONN-8525)

- Fixed a class loading issue. (CONN-8387)

## 1.0.0

**May 6, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Features

New connector.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
