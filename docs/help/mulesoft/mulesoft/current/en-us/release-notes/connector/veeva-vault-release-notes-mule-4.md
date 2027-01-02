---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f90c5f28dac9f1e3f222327948de48aa02b4682b8acfa65fa569ca84d6c30b8b
title: Veeva Vault Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/veeva-vault-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/veeva-vault-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59bee087c5e0c41f98acf007ca3d056f5680472c2a4274a11695e3a1b00d4015
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Veeva Vault Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Veeva Vault (Veeva Vault Connector) enables you to integrate the Veeva Vault
platform with third-party vendors using connector operations in a Mule flow. The connector performs
CRUD (Create, Retrieve, Update, Delete), Query, and Export operations on the vault using Veeva Vault
APIs.

Guide: [Veeva Vault Connector User Guide](https://docs.mulesoft.com/veevavault-connector/latest/)

## 1.5.9

**December 15, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson</code> library is upgraded to version 2.23.1 to address reported security vulnerabilities.</p></div></div></td><td><p>W-25299452</p></td></tr></tbody></table>

## 1.5.8

**November 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson</code> library is upgraded to version 2.23.0.</p></li><li><p>The <code>byte-buddy</code> library is upgraded to version 1.18.17.</p></li></ul></div></div></td><td><p>W-24259548, W-24602595, W-24969442</p></td></tr></tbody></table>

## 1.5.7

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

## 1.5.6

**August 14, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>json</code> library is upgraded to version 20260719 to address reported security vulnerabilities.</p></div></div></td><td><p>W-23441627</p></td></tr></tbody></table>

## 1.5.5

**July 31, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>jackson</code> library is upgraded to version 2.22.1 to address reported security vulnerabilities.</p></div></div></td><td><p>W-23623355</p></td></tr></tbody></table>

## 1.5.4

**June 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-databind</code>, <code>jackson-dataformat-xml</code>, <code>jackson-annotations</code>, and <code>jackson-core</code> libraries are upgraded to version 2.18.6.</p></li><li><p>The <code>org.json:json</code> library is upgraded to version 20240205.</p></li></ul></div></div></td><td><p>W-22925920</p></td></tr></tbody></table>

## 1.5.3

**March 12, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0-24.1</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

## 1.5.2

**September 20, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now passes response fields with null values, as it did for Veeva Vault Connector 1.3.4 and earlier.</p></td><td><p>W-14041593</p></td></tr></tbody></table>

## 1.5.1

**August 15, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Errors that receive the <code>WARN</code> response type are now handled as intended.</p></td><td><p>W-13941310</p></td></tr></tbody></table>

## 1.5.0

**August 11, 2023**

### What’s New

- The original Veeva Vault API headers that are received from an underlying HTTP request are now
  present in the response of every operation and some errors.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

## 1.4.6

**July 18, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>WARNING</code> response type is now handled properly in version 23.1 of the Veeva API.</p></td><td><p>W-13739420</p></td></tr></tbody></table>

## 1.4.5

**June 23, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The org.json library is upgraded to version 20230618 to address reported security vulnerabilities.</p></td><td><p>W-13637107</p></td></tr><tr><td><p>The jackson-databind library is upgraded to version 2.15.2 to address reported security vulnerabilities.</p></td><td><p>W-13637107</p></td></tr></tbody></table>

## 1.4.4

**June 12, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Batch Size</strong> field in the <strong>Query</strong> operation is now deprecated.</p></td><td><p>W-13509061</p></td></tr></tbody></table>

## 1.4.3

**May 15, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>You can now use the maximum query string length of 50,000 in the <strong>Query</strong> operation.</p></td><td><p>W-13195654</p></td></tr></tbody></table>

## 1.4.2

**October 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix reported security vulnerabilities.</p></td><td><p>W-11853404</p></td></tr></tbody></table>

## 1.4.1

**September 30, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Paging did not work correctly with Veeva API v20.3 and later because the paging parameters used were deprecated in those API versions. Now, both the old and new sets of paging parameters are used to support all Veeva API versions.</p></td><td><p>W-11177312</p></td></tr><tr><td><p>The parsing error during response validation is now fixed.</p></td><td><p>W-11729891</p></td></tr></tbody></table>

## 1.4.0

**August 1, 2022**

### What’s New

- The connector now supports the OAuth 2.0 / Open ID connection. For more information, refer to the
  [Veeva Vault Connector Reference](https://docs.mulesoft.com/veevavault-connector/latest/veevavault-connector-reference#config_oauth2-oidc-connection).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

## 1.3.5

**July 21, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20180130 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The session renewal mechanism is no longer faulty. Now, the mechanism is replaced with a more robust way of handling the session renewal using the Mule built-in <a href="https://docs.mulesoft.com/mule-runtime/latest/reconnection-strategy-about">reconnection strategy</a>.</p></td><td><p>W-11192788</p></td></tr><tr><td><p>The JSON parsing error <code>A JSONObject text must begin with '{' at 1 [character 2 line 1]</code> no longer occurs.</p></td><td><p>W-11192788</p></td></tr><tr><td><p>Some special characters in a query did not escape correctly which resulted in errors from Veeva. Now, all characters escape correctly, with the exception of the backslash <code>\</code>.</p></td><td><p>W-11244712</p></td></tr><tr><td><p>The JSON library is updated to fix a security vulnerability.</p></td><td><p>W-11202570</p></td></tr></tbody></table>

## 1.3.4

**December 20, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The AsyncHttpClient closed unexpectedly.</p></td><td><p>SE-23580</p></td></tr></tbody></table>

## 1.3.3

**November 15, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector used a <code>GET</code> operation for query operations, which exceeded the maximum URI length. Now, the connector uses a <code>POST</code> operation for query operations, which does not exceed the maximum URI length.</p></td><td><p>SE-23301</p></td></tr></tbody></table>

## 1.3.2

**September 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Reconnection did not work properly as the connector threw an <code>INVALID_SESSION_ID</code> error and a <code>CONNECT_TIMEOUT</code> error.</p></td><td><p>SE-22748</p></td></tr><tr><td><p>Uploading documents with the <strong>Invoke REST API</strong> operation did not work.</p></td><td><p>SE-22493</p></td></tr></tbody></table>

## 1.3.1

**June 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### Fixed Issues

- The connector threw an execution error when API v21.1 was used. (SE-21252)

- Intermittent execution errors occurred when using the **Invoke REST API** operation. (SE-20175)

## 1.3.0

**February 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### New Features

The connector now supports dynamic configuration for all connection parameter types.

### Fixed Issues

This release contains the following fixed issues:

- The Invoke REST API operation was not supporting an attachment response.

- The Invoke REST API operation was failing to resolve multiple URI parameters.

## 1.2.0

**May 22, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>App/Service</strong></th><th><strong>Version</strong></th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8 and later</p></td></tr><tr><td><p>Veeva Vault APIs</p></td><td><p>18.0 and later</p></td></tr><tr><td><p>Apache Common Language</p></td><td><p>2.6 and later</p></td></tr><tr><td><p>JSON libraries</p></td><td><p>20170516 and later</p></td></tr></tbody></table>

### New Features

The Invoke Rest API operation is now supported, which enables the Veeva Vault Rest APIs that don’t
have defined operations to be called.

### Fixed Issues

This release contains the following fixed issues:

- The Export Documents operation ran in an infinite loop when an invalid or deleted document ID was
  passed.

- The Spark Validator operation failed to verify the Spark message if the Spark headers received
  from the Vault were passed in non-alphabetical order.

## 1.1.0

**February 5, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1 and later</p></div></div></td></tr><tr><td><p><strong>JDK</strong></p></td><td><div><div><p>1.8 and later</p></div></div></td></tr><tr><td><p><strong>Veeva Vault APIs</strong></p></td><td><div><div><p>18.0 and later</p></div></div></td></tr><tr><td><p><strong>Apache Common Language</strong></p></td><td><div><div><p>2.6 and later</p></div></div></td></tr><tr><td><p><strong>JSON libraries</strong></p></td><td><div><div><p>20170516 and later</p></div></div></td></tr></tbody></table>

### New Features

The Spark Message Validator operation was implemented to validate and verify Spark messages with a
public key and signature received from the vault.

### Fixed Issues

This release contains the following fixed issues:

- Export Documents operation should return Job results instead of Job Status response.

- Get Documents and Get Object Records operations threw an error when the Document or Field
  properties list was configured as empty or None.

## 1.0.3

**August 2019**

This is a new release.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
