---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7a2d784d1d4eb80b182cd0c3382f8a599e13646aecfef725e16de8006b3a54be
title: CAQH Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/caqh-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/caqh-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 102ad1df6e5bdadeebe45e87cea02fda43cbf7ac2b856153642a8c6a9cfdcaa8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# CAQH Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for CAQH lets you connect to the CAQH - ProView and DirectAssure Rosters using
CAQH Data API. The connector exposes convenient methods to retrieve information about providers in
real-time for credentialing and other purposes for Participating Organizations. MuleSoft recommends
that you install the latest version of Studio.

Guide: [CAQH Connector User Guide](https://docs.mulesoft.com/caqh-connector/latest/)

## 1.0.1

**May 21, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>Mule Enterprise Edition 4.0.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr><tr><td><p>CAQH - ProView</p></td><td><p>v2</p></td></tr><tr><td><p>CAQH - DirectAssure</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

- Test connection bug is fixed for use in Design Center.

- The Get Provider Credentials operation’s media type is changed to `application/xml`.

- Updated icon to CAQH.

## 1.0.0

**May 3, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>Mule Enterprise Edition 4.0.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr><tr><td><p>CAQH - ProView</p></td><td><p>v2</p></td></tr><tr><td><p>CAQH - DirectAssure</p></td><td><p>v2</p></td></tr></tbody></table>

### Features

- ProView Roster API Service: Add, update, or delete roster request for CAQH ProView.

- Proview Roster Status Check: Check status of providers in CAQH ProView.

- DirectAssure Roster API Service: Add, update, or delete roster Request for CAQH DirectAssure.

- DirectAssure Roster Status Check: Check status of providers in CAQH DirectAssure.

### Fixed Issues

First version.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
