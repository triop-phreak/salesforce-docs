---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 12f1e1e43520a9d3724fcdcd28d1aaa619bc0f868a709a9984facb5ea58c97ed
title: Salesforce Data Cloud Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/salesforce-data-cloud-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/salesforce-data-cloud-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 082f041b4407fa261a0df503f2e372a498ff1a7f163cd1cbc33d1d0890cacd3f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Salesforce Data Cloud Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce Data Cloud (Salesforce Data Cloud Connector) provides MuleSoft
developers with a quick and easy way to integrate with Salesforce Data 360 (formerly Salesforce Data
Cloud) API endpoints. Users can automate data ingestion from third parties, query the Data 360 Data
Lake, search and query customer profile information and calculated insights, and consume data action
events to enrich the 360-degree view of their customers in their Data 360 instance.

Guide: [Salesforce Data Cloud Connector User Guide](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/)

## 1.5.2

**December 10, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><strong>OAuth Client Credentials</strong>, <strong>OAuth JWT</strong>, and <strong>OAuth Username Password</strong> connections now use the token lifetime to refresh a cached Data Cloud access token before it expires. Subsequent ingest and API calls no longer fail with a connectivity error caused by an expired token. If the token response doesn’t include an expiration time, the connector retains its existing behavior: it sends the request and invalidates the connection if the response is unauthorized.</p></div></div></td><td><div><div><p>W-24988405</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The JSON library is upgraded to version 20260814 to address <code>CVE-2026-59171</code>.</p></li><li><p>The Apache Commons Validator library is upgraded to version 1.11.0.</p></li></ul></div></div></td><td><div><div><p>W-24943954, W-24926997</p></div></div></td></tr></tbody></table>

## 1.5.1

**September 24, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.5.0

**August 20, 2026**

### What’s New

- The connector now includes these Query v3 operations:

  - **Query v3**

  - **Query v3 - Get Status**

  - **Query v3 - Get Rows**

  - **Query v3 - Get Chunk**

  - **Query v3 - Get Metadata**

  - **Query v3 - Cancel**

For more information, see
[Salesforce Data Cloud Connector Reference](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference)
and
[Salesforce Data Cloud Connector Examples](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-examples).
For more information about migration, see
[Migrate to Query API V3](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/query-api-migration.html).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.4.0

**April 2, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>For the <strong>OAuth JWT flow</strong> connection type, the connector now automatically sets the keystore type to BCFKS when operating in a FIPS-compliant environment.</p></div></div></td><td><div><div><p>W-21802214</p></div></div></td></tr></tbody></table>

## 1.3.1

**April 11, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This connector version supports Maven 3.6.x and earlier.</p></div></div></td><td><div><div><p>W-18256219</p></div></div></td></tr></tbody></table>

## 1.3.0

**April 11, 2025**

> [!NOTE] Salesforce Data Cloud 1.3.0 doesn’t support Maven 3.6.x and earlier. All other Salesforce
> Data Cloud connector versions support Maven 3.6.x and earlier.

### What’s New

- This connector now supports the OAuth Client Credentials connection type. For more information,
  refer to
  [OAuth Client Credentials](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference#SdcConfig_OauthClientCredentials).

- This connector now includes the new **Bulk - List Jobs** operation. For more information, refer to
  [Bulk - List Jobs](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference#GetBulkJobs).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>commons-collections</code> dependency is excluded to address reported security vulnerabilities. Now, the connector includes a direct dependency to version 4.4 of <code>commons-collections4</code>.</p></div></div></td><td><div><div><p>W-16842162</p></div></div></td></tr></tbody></table>

## 1.2.1

**July 12, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>OAuth JWT</strong> and <strong>OAuth Username Password</strong> connection types now include the new <strong>Data Space</strong> field.</p></div></div></td><td><div><div><p>W-14227473</p></div></div></td></tr></tbody></table>

## 1.2.0

**June 13, 2024**

### What’s New

- This connector is now compatible with Java 17.

- You can now use the following new operations:

  - **Query V2**

    Supports SQL queries in ANSI standard and returns results as an array of records. The input
    objects include data stream, profile and engagement data model objects, and unified data model
    objects.

    For more information, see
    [Query v2](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference#QueryAnsiSqlV2).

  - **Query v2 - Get Next Batch**

    Returns the next batch of data from the initial POST request.

    For more information, see
    [Query v2 - Get Next Batch](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference#GetNextBatchAnsiSqlV2).

- The connector is rebranded from Anypoint Connector for Salesforce CDP to Anypoint Connector for
  Salesforce Data Cloud (Salesforce Data Cloud Connector).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.0

**January 4, 2022**

### What’s New

- Added operations to look up and search customer profile information using the
  [Salesforce CDP Profile API Library](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-profile-call-overview.html).

- Added operations to query calculated insights using the
  [Salesforce CDP Calculated Insights API Library](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-ci-call-overview.html).

- Added a **Data Action Webhook** source and configuration to consume
  [Salesforce CDP Data Action](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions.htm&type=5)
  events.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.0.1

**October 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The OAuth JWT configuration didn’t support a relative path for keystore file.</p></td><td><p><a href="https://gus.my.salesforce.com/visualforce/session?url=https://gus.lightning.force.com/lightning/r/ADM_Work__c/a07EE00000K7SYpYAN/view">W-10099284</a></p></td></tr></tbody></table>

## 1.0.0

**October 14, 2021**

### What’s New

This is a new connector.

For a list of supported configurations and operations, refer to the
[Salesforce Data Cloud Connector Reference Guide](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>Open JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## See Also

- [Salesforce Data Cloud Connector Reference](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
