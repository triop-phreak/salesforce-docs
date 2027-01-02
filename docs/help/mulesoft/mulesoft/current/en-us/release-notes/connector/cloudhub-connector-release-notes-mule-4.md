---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9e8fe82700351597f42bb9904c0e9684fb973a6da4135b72c491e324096d549
title: CloudHub Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/cloudhub-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/cloudhub-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02f15e742cdf69092a583ecbd3c3db3cc37fd9b541473b766ac74b934907154d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# CloudHub Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for CloudHub (CloudHub Connector) enables you to connect to the CloudHub API from
your Mule application.

Guide: [CloudHub Connector User Guide](https://docs.mulesoft.com/cloudhub-connector/latest/)

## 1.2.0

**January 11, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.1.1

**April 26, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.google.code.gson library is upgraded to version 2.10.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12980396</p></div></div></td></tr><tr><td><div><div><p>The connector no longer throws an invalid permission error when there are consecutive calls for the authorization check.</p></div></div></td><td><div><div><p>W-12980396</p></div></div></td></tr></tbody></table>

## 1.1.0

**October 6, 2022**

### What’s New

- CloudHub Connector now supports Connected Apps Credentials through OAuth Client Credentials
  authentication. For more information, refer to
  [Connected Apps](https://docs.mulesoft.com/access-management/connected-apps-overview) and
  [OAuth Client Credentials](https://docs.mulesoft.com/cloudhub-connector/latest/cloudhub-connector-ref#Config_OauthClientCredentials).

- The com.google.code.gson library is upgraded to version 2.9.0 to address reported security
  vulnerabilities.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.4.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Mapping fields when creating a notification now works as intended.</p></div></div></td><td><div><div><p>W-11741367</p></div></div></td></tr></tbody></table>

## 1.0.2

**August 9, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.google.code.gson library is upgraded to version 2.8.9 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11488986</p></div></div></td></tr></tbody></table>

## 1.0.1

**October 22, 2018**

### Minimum Mule Version

Mule 4.1.1

### New Features

- Improved reliability when creating notifications

## 1.0.0

**August 23, 2018**

### Minimum Mule Version

Mule 4.1.1

### New Features

- CloudHub Connector for Mule 4, gives the capability of create, consume and manage notifications.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
