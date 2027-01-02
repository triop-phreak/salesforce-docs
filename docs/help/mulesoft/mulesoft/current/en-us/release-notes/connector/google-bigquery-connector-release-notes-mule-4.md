---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4195c518273d9c7077036debc3c90f336675288bdc632f0eb98e9b026b6cd2b4
title: Google BigQuery Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/google-bigquery-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/google-bigquery-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d67e73eab1cfe2c460ace815a9feb98f0c0ed1015b3bdd1d854190fbefde826d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Google BigQuery Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Google BigQuery (Google BigQuery Connector) gives you access to the Google
BigQuery platform. This connector exposes operations provided by the Google BigQuery REST API.

Guide: [Google BigQuery Connector User Guide](https://docs.mulesoft.com/google-bigquery-connector/latest/)

## 1.3.1

**November 3, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>DataSense for the <strong>Query</strong> and <strong>Get Query Results</strong> operations now describes each result row and its attributes, instead of an output wrapper and operation-level attributes. The data these operations return at runtime is unchanged.</p></div></div></td><td><div><div><p>W-18644209</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>com.auth0:java-jwt</code> library is upgraded to version 4.6.2.</p></li></ul></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 1.3.0

**October 9, 2026**

### What’s New

- The connector now includes a
  [**Workload Identity Federation**](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference#Config_Wif)
  connection that uses MuleSoft as the identity provider. You can authenticate to Google BigQuery
  with an Anypoint Connected App and a Google `external_account` configuration instead of a
  service-account key.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>org.apache.logging.log4j:log4j-core</code> library is upgraded to version 2.26.1.</p></li><li><p>The <code>io.netty:netty-codec-http</code> library is upgraded to version 4.2.18.Final.</p></li><li><p>The <code>commons-codec:commons-codec</code> library is upgraded to version 1.22.1.</p></li></ul></div></div></td><td><div><div><p>W-24262985, W-3300013</p></div></div></td></tr></tbody></table>

## 1.2.1

**August 14, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Get Query Results</strong> operation now applies the configured <strong>Max Results</strong> value to every page, instead of only the first page.</p></div></div></td><td><div><div><p>W-22397918</p></div></div></td></tr><tr><td><div><div><p>JWT connections no longer receive an HTTP 401 error on the operation that immediately follows a paginated <strong>Get Query Results</strong> call.</p></div></div></td><td><div><div><p>W-23091542</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.18.6.</p></li><li><p>The <code>log4j</code> library is upgraded to version 2.25.4.</p></li></ul></div></div></td><td><div><div><p>W-22397918, W-23471765</p></div></div></td></tr></tbody></table>

## 1.2.0

**February 10, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release includes general security fixes.</p></td><td><p>W-20976447</p></td></tr></tbody></table>

## 1.1.9

**March 26, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The log4j dependency is upgraded to version 2.17.1 to address reported security vulnerabilities.</p></td><td><p>W-17235126</p></td></tr></tbody></table>

## 1.1.8

**August 12, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.7

**June 25, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Google BigQuery Connector no longer hangs when an exception happens in an HTTP client.</p></td><td><p>W-14051457</p></td></tr></tbody></table>

## 1.1.6

**June 24, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Pagination in the <strong>Get Query Results</strong> operation now works as intended when the returned rows are greater than the <strong>Max Results</strong> value.</p></td><td><p>W-13157049</p></td></tr></tbody></table>

## 1.1.5

**Jan 17, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The access token creation configuration now works correctly.</p></td><td><p>W-14270208</p></td></tr></tbody></table>

## 1.1.4

**Oct 2, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The com.google.guava component is upgraded from version 25.0-jre to 32.0.1-jre.</p></td><td><p>W-13844852</p></td></tr><tr><td><p>The selenium-java component is upgraded from version 3.141.59 to 4.0.0.</p></td><td><p>W-13844852</p></td></tr><tr><td><p>The io.netty library is upgraded to version 4.1.94.Final.</p></td><td><p>W-13844852</p></td></tr><tr><td><p>The connector now returns the correct <code>payload.status.errorResult.message</code> in <code>src/test/munit/jobs/operations/jwt/job-operation-cancel-test-suite.xml</code>.</p></td><td><p>W-13844852</p></td></tr></tbody></table>

## 1.1.3

**May 12, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the Jackson Core library from com.fasterxml.jackson.core:jackson-core:2.13.1 to com.fasterxml.jackson.core:jackson-core:2.15.0.</p></td><td><p>W-12665459</p></td></tr></tbody></table>

## 1.1.2

**February 3, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Query</strong> operation now regenerates the connection after the token expires.</p></td><td><p>W-12236804</p></td></tr></tbody></table>

## 1.1.1

**October 19, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Library dependencies are upgraded to address reported security vulnerabilities.</p></td><td><p>W-11913985</p></td></tr></tbody></table>

## 1.1.0

**August 25, 2022**

### What’s New

- You can now view the schema in the attributes of the **Query** and the **Get Query Results**
  operations.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Query</strong> operation now returns the correct API response.</p></td><td><p>W-11515614</p></td></tr></tbody></table>

## 1.0.0

**March 25, 2022**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the Google BigQuery Connector
Reference Guide.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Google BigQuery REST API</p></td><td><p>v2</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th></tr></thead><tbody><tr><td><p>It is not possible to use the <strong>Test connection</strong> feature for the OAuth2 connection in Anypoint Studio.</p></td><td><p>Use the JWT connection.</p></td></tr><tr><td><p>It is not possible to resolve metadata using the OAuth2 connection for the <strong>On Table Row</strong> source in Anypoint Studio.</p></td><td><p>Use the JWT connection.</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
