---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2146189316806930e6ef72a367b7d3992f45136338202adbecef1a230acbdcf
title: Neo4j Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/neo4j-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/neo4j-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1bc4517e172af6f8c0142a5c1fb9d8c46c2d64586ed24bff2c9f0051294ec451
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Neo4j Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Neo4j (Neo4j Connector) provides the capability to execute Cypher Query
Language (CQL) statements and run basic operations, such as create, update, delete, and select nodes
in a Neo4j Graph database instance.

Guide: [Neo4j Connector Guide](https://docs.mulesoft.com/neo4j-connector/latest/)

## 4.0.6

**December 9, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.15</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## 4.0.5

**November 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.15</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Guava library is upgraded to version 33.8.0-jre.</p></li><li><p>The Netty Handler library is upgraded to version 4.2.20.Final.</p></li><li><p>The Reactor Core library is upgraded to version 3.8.8.</p></li></ul></div></div></td><td><div><div><p>W-24783716, W-3300013</p></div></div></td></tr></tbody></table>

## 4.0.4

**October 21, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.15</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Guava library is upgraded to version 33.7.2-jre to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24542330</p></div></div></td></tr></tbody></table>

## 4.0.3

**September 18, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.15</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Neo4j Java driver is upgraded to version 5.28.15.</p></li><li><p>The Netty Handler library is upgraded to version 4.2.18.Final.</p></li><li><p>The Reactor Core library is upgraded to version 3.8.7.</p></li></ul></div></div></td><td><div><div><p>W-24117520</p></div></div></td></tr></tbody></table>

## 4.0.2

**September 3, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.14</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## 4.0.1

**July 27, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

- The Neo4j Java driver is upgraded to 5.28.14.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.14</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Guava library is upgraded to version 33.6.0-jre.</p></li><li><p>The Gson library is upgraded to version 2.14.0.</p></li><li><p>The Commons IO library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><div><div><p>W-23441591</p></div></div></td></tr></tbody></table>

## 4.0.0

**September 14, 2025**

### What’s New

- The connector is now fully compatible with modern Neo4j versions (4.4 and later) and the latest
  Mule runtime engines (4.9.0 and later), leveraging the updated Neo4j Java driver.

- The connector simplifies configuration to only require a BOLT URL, as all metadata operations use
  native Cypher queries through a BOLT connection. The `REST URL` parameter is now removed.

- The connector offers improved metadata resolution for a smoother experience in Anypoint Studio,
  providing access to new features such as reactive APIs, multi-database support, and enhanced
  security.

- The connector no longer supports Neo4j 3.x servers, Mule runtime versions earlier than 4.9.0, or
  JDK versions earlier than 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>5.28.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## 3.0.10

**November 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.6</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Guava library is upgraded to version 33.8.0-jre.</p></li><li><p>The Reactor Core library is upgraded to version 3.8.8.</p></li></ul></div></div></td><td><div><div><p>W-24783703, W-3300013</p></div></div></td></tr></tbody></table>

## 3.0.9

**October 21, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.6</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Guava library is upgraded to version 33.7.2-jre to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24542195</p></div></div></td></tr></tbody></table>

## 3.0.8

**September 29, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.6</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Commons IO library is upgraded to version 2.22.0.</p></li><li><p>The Gson library is upgraded to version 2.14.0.</p></li></ul></div></div></td><td><div><div><p>W-24282053</p></div></div></td></tr></tbody></table>

## 3.0.7

**July 4, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.6</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 3.0.6

**June 14, 2023**

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.6</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Updated the following dependencies: Google Guava from 25.1-jre to 32.0.1-jre, Google Gson from 2.8.9 to 2.10.1, commons-io from 2.7 to 2.13.0, and neo4j-java-driver from 1.7.5 to 1.7.6.</p></div></div></td><td><div><div><p>W-13464607</p></div></div></td></tr></tbody></table>

## 3.0.5

**November 12, 2021**

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed vulnerability issues.</p></div></div></td><td><div><div><p>CONN-9291</p></div></div></td></tr></tbody></table>

## 3.0.4

**September 7, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

### Features

- Fixed vulnerability issues (CONN-6883).

## 3.0.3

**November 6, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

### Features

- Downgraded parent to restore compatibility with Runtime version 4.1.1.

## 3.0.2

**November 4, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

### Features

- Internal improvements

- Added logging to the DEBUG level to aid troubleshooting.

## 3.0.1

**August 27, 2019**

This release updates the Neo4j Bolt API to version 1.7.5.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.7.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.7 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.7-changelog).

## 3.0.0

**January 31, 2018**

This release updates Neo4j for Mule 4.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Neo4j Bolt API</p></td><td><p>1.5</p></td></tr></tbody></table>

See the
[Neo4j Java driver v1.5 change log](https://github.com/neo4j/neo4j-java-driver/wiki/1.5-changelog).

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
