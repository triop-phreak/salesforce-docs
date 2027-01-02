---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef9ae62c08e090c6dda13653f3bab279caf8c68e47a53cdbe0afc5a6c37573d6
title: HTTP Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/connector-http.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/connector-http
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f1e7d19a4e88dcb71298a47cd430e0356ef7e8485a6ec5a4a1da2d5418ac8d26
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# HTTP Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for HTTP (HTTP Connector) enables you to declare HTTP servers that listen to
requests and trigger flows, as well as HTTP clients that can communicate with any HTTP service.

Guide: [HTTP Connector User Guide](https://docs.mulesoft.com/http-connector/latest/)

## 1.12.4

**December 9, 2026**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Sockets Connector dependency is upgraded to 1.2.11.</p></td><td><p>W-25053707</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.12.3

**December 4, 2026**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Sockets Connector dependency is upgraded to 1.2.10.</p></td><td><p>W-25053707</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.12.2

**October 8, 2026**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>HTTP Connector no longer reports TLS handshake errors when the remote server closes an HTTPS connection.</p></td><td><p>W-24059146</p></td></tr><tr><td><p>The connector packaging is updated to use the new mechanism for declaring supported Java versions.</p></td><td><p>W-24213325</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.12.1

**August 18, 2026**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The plugins used for packaging the connector are updated to generate complete and accurate metadata at build time.</p></td><td><p>W-23815437</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.12.0

**August 4, 2026**

### What’s New

- The connector now reports a validation warning at deployment time when an `http:listener-config`
  is declared but isn’t referenced by any **Listener**, helping you detect orphaned listener
  configurations.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Response Timeout</strong> and the connection pool acquisition timeout no longer conflict.</p></td><td><p>W-23131874</p></td></tr><tr><td><p>HTTP request URL validation at deployment time no longer produces false warnings when the request path or URL is set using a property placeholder.</p></td><td><p>W-23049232</p></td></tr><tr><td><p>Carriage return and line feed (CR/LF) characters in HTTP header values are now sanitized instead of causing the message to be rejected.</p></td><td><p>W-22252135</p></td></tr><tr><td><p>Requests canceled because the graceful shutdown period expired now return an HTTP 503 (Service Unavailable) response instead of an HTTP 500 (Internal Server Error) response.</p></td><td><p>W-21580619</p></td></tr><tr><td><p>The HTTP Connector proxy configuration no longer logs unnecessary WARN messages on Mule 4.9 and earlier runtime versions.</p></td><td><p>W-21948326</p></td></tr><tr><td><p>The Grizzly library is upgraded to 2.3.36-MULE-031.</p></td><td><p>W-21337433</p></td></tr><tr><td><p>The Sockets Connector dependency is upgraded to 1.2.9.</p></td><td><p>W-21770069</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later (on 4.9.x, use 4.9.9 or later)</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.11.3

**May 14, 2026**

### What’s New

- The release 1.11.3 addresses a regression introduced in release 1.11.2, and includes all fixes
  from that release.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Build failures caused by an incorrectly published <code>pom.xml</code> in Exchange for HTTP Connector 1.11.2 are now fixed. The malformed POM caused the <code>mule-maven-plugin</code> to incorrectly resolve dependencies, resulting in the package <code>org.mule.extension.socket.api.socket.tcp</code> being exported by both the HTTP and Sockets connectors.</p></td><td><p>W-22489693</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.11.2 (Deprecated)

**May 12, 2026**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The plugins used for packaging are updated to fix a connector metadata generation issue related to Java 17 compatibility.</p></td><td><p>W-20903962</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.11.1

**January 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Spring dependencies are now removed from HTTP Connector and are only present in internal test modules.</p></td><td><p>W-19774918</p></td></tr><tr><td><p>A potential <code>NullPointerException</code> error that occurred during Abstract Syntax Tree (AST) validations at deployment time is now resolved, ensuring more stable application deployments.</p></td><td><p>W-20064897</p></td></tr><tr><td><p>The HTTP Connector <strong>Listener</strong> operation now correctly enforces the protocol version setting. Previously, a configuration set to HTTP/1 only incorrectly allowed incoming HTTP/2 connections.</p></td><td><p>W-19889726</p></td></tr><tr><td><p>HTTP Connector no longer adds erroneous Transfer-Encoding headers to HTTP/2 responses.</p></td><td><p>W-19845365</p></td></tr></tbody></table>

## 1.11.0

**October 3, 2025**

### What’s New

- The connector supports HTTP/2 (experimental in Mule runtime 4.10.0 and subject to change),
  enabling faster and more efficient HTTP communication. See
  [HTTP/2 Support](https://docs.mulesoft.com/http-connector/latest/http-2-support).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.10.6

**September 30th, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now avoids unnecessary internal thread jumps when handling small payloads.</p></td><td><p>W-19545477</p></td></tr><tr><td><p>Request headers are now injected correctly for Visualizer.</p></td><td><p>W-19564419</p></td></tr><tr><td><p>Internal dependencies are upgraded.</p></td><td><p>W-19772921</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
