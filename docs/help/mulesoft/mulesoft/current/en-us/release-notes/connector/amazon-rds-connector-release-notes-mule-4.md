---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e25880d0473e29095b4dca30bae0e7b0fd8635017243da2fefdadc2e528ccd3
title: Amazon RDS Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/amazon-rds-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/amazon-rds-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec7ccadaeac6f390fff243ba06d02c61f2e9524ab599cf50f839bfc252e8eca7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Amazon RDS Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Amazon Relational Database Service (Amazon RDS Connector) makes it easy to
set up, operate, and scale a relational database in the cloud. The Amazon RDS Connector provides
connectivity to the Amazon Relational Database Service (Amazon RDS) API, enabling you to interface
with Amazon RDS to provide cost-efficient and resizable capacity while automating time-consuming
administration tasks such as hardware provisioning, database setup, patching, and backups.

Starting with v.1.0.0, the RDS connector is licensed commercially with Anypoint Platform as with
other Select connectors.

Guide: [Amazon RDS Connector](https://docs.mulesoft.com/amazon-rds-connector/latest/)  
Reference: [Amazon RDS Connector Reference](https://docs.mulesoft.com/amazon-rds-connector/latest/amazon-rds-connector-reference)

## 1.4.4

**November 2, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.56.0</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to version 2.56.0.</p></li><li><p>The <code>netty</code> libraries are upgraded to version 4.2.19.Final.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.4.</p></li></ul></div></div></td><td><div><div><p>W-24602319, W-3300013</p></div></div></td></tr></tbody></table>

## 1.4.3

**July 7, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.46.10</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson-databind</code> library is upgraded to version 2.22.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23286191</p></div></div></td></tr></tbody></table>

## 1.4.2

**June 26, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.46.10</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.46.10.</p></li><li><p>The <code>netty-codec</code>, <code>netty-codec-http</code>, <code>netty-codec-http2</code> and <code>netty-handler</code> libraries are upgraded to version 4.1.135.Final.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.21.1.</p></li><li><p>The <code>model.mapper</code> library is upgraded to version 3.2.6.</p></li></ul></div></div></td><td><div><div><p>W-22899692</p></div></div></td></tr></tbody></table>

## 1.4.1

**April 21, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.40.9</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly supports separate configuration of custom STS and custom service endpoints. This ensures that role-based authentication succeeds in private network environments and no longer fails with a 404 error when both endpoints are used.</p></div></div></td><td><div><div><p>W-22040640</p></div></div></td></tr><tr><td><div><div><p>The AWS SDK dependency now excludes the <code>netty-codec-http</code> and <code>netty-codec-http2</code> libraries, and AWS STS dependency now excludes the <code>jackson-core</code> library to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-21919400</p></div></div></td></tr></tbody></table>

## 1.4.0

**December 21, 2025**

### What’s New

- Amazon RDS Connector now supports passing an external ID in Role-based authentication.

- The AWS SDK version is upgraded from 2.33.4 to 2.40.9.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.40.9</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.12

**September 19, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.33.4</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Dozer Mapper library is replaced by the Model Mapper library.</p></li><li><p>The Jackson library is upgraded to version 2.19.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li></ul></div></div></td><td><div><div><p>W-19578770</p></div></div></td></tr><tr><td><div><div><p>The AWS SDK version is upgraded from 2.31.16 to 2.33.4.</p></div></div></td><td><div><div><p>W-19578770</p></div></div></td></tr></tbody></table>

## 1.3.11

**September 30, 2024**

### What’s New

- The AWS SDK version is upgraded from 1.12.686 to 2.20.153.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v2.20.153</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.10

**May 8, 2024**

### What’s New

- This release includes only non-user-impacting changes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.12.686</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.9

**April 29, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.12.686</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.3.8

**June 14, 2023**

### What’s New

- The `com.fasterxml.jackson.core:jackson-databind:2.15.0` dependency is upgraded to
  `com.fasterxml.jackson.core:jackson-databind:2.15.0`.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>com.fasterxml.jackson.core:jackson-databind:2.15.0</code> dependency is upgraded to <code>com.fasterxml.jackson.core:jackson-databind:2.15.0</code> to fix a security vulnerability.</p></td><td><p>W-12665854</p></td></tr></tbody></table>

## 1.3.7

**October 28, 2022**

### What’s New

- The `com.fasterxml.jackson.core:jackson-databind:2.13.2.2` dependency is upgraded to
  `com.fasterxml.jackson.core:jackson-databind:2.13.4.2`.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> dependency is upgraded to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix a security vulnerability.</p></td><td><p>W-11853418</p></td></tr></tbody></table>

## 1.3.6

**April 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></td><td><p>W-10920472</p></td></tr></tbody></table>

## 1.3.5

**January 10, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></td><td><p>CONN-9807</p></td></tr></tbody></table>

## 1.3.4

**September 9, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The exception handler incorrectly wrapped errors to the <code>MULE:ANY</code> error type. Now, errors occur without any modification or wrapping.</p></td><td><p>CONN-8787</p></td></tr></tbody></table>

## 1.3.3

**February 11, 2021**

### Compatibility

Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- Upgraded the Amazon SDK for Java dependency to version 1.11.946.

### Fixed Issues

- Removed the vulnerabilities caused by the Jackson Dataformat: CBOR library (CONN-7656).

## 1.3.2

**October 23, 2020**

### Compatibility

Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Multiple libraries have been updated to the latest version.

### Fixed Issues

None

## 1.3.1

**July 23, 2020**

### Compatibility

Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Upgraded AWS Java dependency to version 1.11.816.

### Fixed Issues

None

## 1.3.0

**January 23, 2020**

### Compatibility

The Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.649</p></td></tr><tr><td><p>Java</p></td><td><p>1.8.0_x</p></td></tr></tbody></table>

### Features

Implemented support for TLS configuration. (CONN-3628)

### Fixed Issues

Added missing sessionToken field into the configuration (SE-14206)

## 1.2.0

**April 16, 2019**

Release notes for version 1.2.0 of the Amazon RDS connector.

### Compatibility

The Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.515</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 and later</p></td></tr></tbody></table>

### Features

- Added support for connecting to new AWS region endpoints.

## 1.1.0

**February 21, 2018**

Release notes for version 1.1.0 of the Amazon RDS connector.

### Compatibility

The Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Application/Service</p></td><td><p>Version</p></td></tr><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.172</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 or higher</p></td></tr></tbody></table>

### Fixed Issues

AWS connectors shared a common library for the supported region endpoints that caused an issue when
two different AWS connectors were used in a Mule app. This version fixes this issue.

## 1.0.0

**November 18, 2017**

Release notes for version 1.0.0 of the Amazon RDS connector.

### Compatibility

The Amazon RDS Connector is compatible with:

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Application/Service</p></td><td><p>Version</p></td></tr><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.172</p></td></tr><tr><td><p>Java</p></td><td><p>1.8 or higher</p></td></tr></tbody></table>

### Features

- Built with the new AnyPoint SDK (Extensions Framework) v1.0.0-rc-SNAPSHOT

- Built with AWS SDK v1.11.172

- Support for Temporary Credentials - A checkbox named Try Default AWS Credentials Provider Chain
  has been added to the Global Configuration Elements. If selected, the connector will first try to
  obtain the credentials from an AWS environment.

- Support for Retry Policy - The connector can be configured with a Reconnection strategy that is
  provided in the Advanced tab

The following operations are supported:

Database Instances:

- CreateDBInstance

- CreateDBInstanceReadReplica

- DeleteDBInstance

- DescribeDBInstances

- ModifyDBInstance

- RebootDBInstance

- RestoreDBInstanceFromDBSnapshot

- RestoreDBInstanceToPointInTime

- StartDBInstance

- StopDBInstance

Database Snapshots:

- CreateDBSnapshot

- DeleteDBSnapshot

- DescribeDBSnapshots

- ModifyDBSnapshot

Events:

- DescribeEvents

Reserved Database Instances:

- DescribeReservedDBInstances

- DescribeReservedDBInstancesOfferings

- PurchaseReservedDBInstancesOffering

### Fixed Issues

Initial version.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
