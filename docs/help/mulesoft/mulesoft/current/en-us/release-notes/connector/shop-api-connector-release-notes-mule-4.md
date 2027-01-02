---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06852fecad862217066730bb969c6ee7b26c9a9c2a0c58e8de382b4f9ec33089
title: Commerce Cloud B2C Shop Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/shop-api-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/shop-api-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 663093ff1f6b30d8e055b41f86f44cfe451fd9c140d7e00dc9b2de979b02b8f7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Commerce Cloud B2C Shop Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Commerce Cloud B2C Shop APIs (B2C Shop Connector) provides a quick and easy
way to integrate with Salesforce Commerce Cloud B2C Shop API endpoints.

> [!NOTE] No further updates or new versions are planned for this connector. Use
> [Anypoint Connector for HTTP (HTTP Connector)](https://docs.mulesoft.com/http-connector/latest/) instead. Refer to the
> [migration guide](https://developer.salesforce.com/docs/commerce/commerce-api/guide/migrate-mulesoft-http-connector.html).

Guide:
[Commerce Cloud B2C Shop Connector User Guide](https://docs.mulesoft.com/commerce-cloud-shop-api-connector/latest/)

## 2.1.2

**April 25, 2025**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.6.14 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.1.1

**March 7, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.4.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Internal dependencies are upgraded.</p></div></div></td><td><div><div><p>W-13607753</p></div></div></td></tr></tbody></table>

## 2.1.0

**February 27, 2023**

### What’s New

- B2C Shop Connector now supports the following new operations:

  - **Authenticate Customer**

  - **Get Access Token**

  - **Logout Customer**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8.x</p></td></tr></tbody></table>

## 2.0.1 (Deprecated)

**March 8, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Minor security bugs.</p></div></div></td><td><div><div><p>W-10362098</p></div></div></td></tr></tbody></table>

## 2.0.0 (Deprecated)

**March 2, 2021**

### Compatibility

B2C Shop Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8.x</p></td></tr></tbody></table>

### Features

- B2C Shop Connector provides access to Salesforce Commerce Cloud B2C Shop APIs for the below
  workflows:

  <table><colgroup><col> <col></colgroup><thead><tr><th>Workflow</th><th>Version</th></tr></thead><tbody><tr><td><p>Shopper Customer</p></td><td><p>0.0.24</p></td></tr><tr><td><p>Shopper Baskets</p></td><td><p>0.2.1</p></td></tr><tr><td><p>Shopper Orders</p></td><td><p>0.0.27</p></td></tr><tr><td><p>Shopper Promotions</p></td><td><p>1.0.18</p></td></tr><tr><td><p>Shopper Search</p></td><td><p>1.0.23</p></td></tr><tr><td><p>Shopper Product</p></td><td><p>0.0.13</p></td></tr><tr><td><p>Shopper Gift Certificates</p></td><td><p>1.0.9</p></td></tr></tbody></table>

- The connector is updated with the latest Salesforce Commerce B2C Shop APIs.

### Fixed In This Release

- Fixed the broken Shopper Customer endpoints.

## 1.0.0 (Deprecated)

**January 4, 2021**

New connector.

### Compatibility

B2C Shop Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>1.8.x</p></td></tr></tbody></table>

### Features

B2C Shop Connector provides access to Salesforce Commerce Cloud B2C Shop APIs for the following
workflows:

<table><colgroup><col> <col></colgroup><thead><tr><th>Workflow</th><th>Version</th></tr></thead><tbody><tr><td><p>Shopper Customer</p></td><td><p>0.0.23</p></td></tr><tr><td><p>Shopper Baskets</p></td><td><p>0.2.1</p></td></tr><tr><td><p>Shopper Orders</p></td><td><p>0.0.27</p></td></tr><tr><td><p>Shopper Promotions</p></td><td><p>1.0.18</p></td></tr><tr><td><p>Shopper Search</p></td><td><p>1.0.23</p></td></tr><tr><td><p>Shopper Product</p></td><td><p>0.0.13</p></td></tr><tr><td><p>Shopper Gift Certificates</p></td><td><p>1.0.9</p></td></tr></tbody></table>

### Fixed Issues

None.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
