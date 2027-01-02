---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e8713cae6a8926ef693860d05a975096a9499dd64fa38d9e9e873a0381c54c7
title: WebSockets Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/websockets-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/websockets-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 97d47be7e9d2b14304c5975dc5a758a501abd71c08eeb0a6bcc6aab62ec94a31
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# WebSockets Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for WebSockets (WebSockets Connector) establishes bidirectional and full-duplex
communication between a server and client, implements server push notifications, works with the HTTP
infrastructure, and removes the need for clients to regularly poll the server for new data.

Guide: [WebSockets Connector](https://docs.mulesoft.com/websockets-connector/latest/)  
Reference: [WebSockets Connector Reference](https://docs.mulesoft.com/websockets-connector/latest/websockets-connector-reference)

## 1.0.6

**December 6, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>WebSockets Connector now logs a warning when a message is received on an outbound socket and no outbound listener is defined for that socket or the listener is stopped, instead of logging that message only when debug logging is enabled.</p></td><td><p>W-24435611</p></td></tr></tbody></table>

## 1.0.5

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.4

**August 17, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.3

**June 27, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Open Outbound Socket</strong> operation now correctly closes the previous connection and retains the new connection when reconnecting with the same socket ID.</p></td><td><p>W-19389824</p></td></tr><tr><td><p>WebSockets Connector now uses the retry support from <code>mule-api</code> instead of&nbsp;<code>mule-core</code> if available.</p></td><td><p>W-19290853</p></td></tr></tbody></table>

## 1.0.2

**March 26, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>WebSockets Connector now closes duplicate connections when trying to use the same socket ID.</p></td><td><p>W-17502656</p></td></tr></tbody></table>

## 1.0.1

**January 8, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 1.0.0

**November 15, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>App/Service</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr></tbody></table>

New release.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
