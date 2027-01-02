---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d88fb7eefac65deafc9019299aa3e6322b6af1910c7a67168d104638b6c0b121
title: Salesforce Marketing Cloud Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/salesforce-mktg-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/salesforce-mktg-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe5e4489af6353d79bf8700784418453303e86811525e944e39a920a650e0e44
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Salesforce Marketing Cloud Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce Marketing Cloud (Salesforce Marketing Cloud Connector) enables you
to connect to the Salesforce Marketing Cloud web services using the Salesforce Exact Target API.
This connector exposes convenient methods for managing objects and calling services provided by the
Salesforce Exact Target API, also known as Salesforce Marketing Cloud.

Guide:
[Salesforce Marketing Cloud Connector User Guide](https://docs.mulesoft.com/salesforce-marketing-cloud-connector/latest/)

## 6.0.0

**November 12, 2026**

### What’s New

- Spring is no longer included with the connector. Applications that used Spring classes from this
  connector must provide Spring themselves.

- SOAP requests now use Mule SOAP engine 3.0.3 and Apache CXF 4.2.4.

For more information about how to upgrade, see
[Upgrading and Migrating Salesforce Marketing Cloud Connector to 6.x](https://docs.mulesoft.com/salesforce-marketing-cloud-connector/latest/salesforce-mktg-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>jackson-databind</code>, <code>jackson-core</code>, <code>jackson-dataformat-xml</code>, <code>jackson-datatype-jsr310</code>, and <code>jackson-module-jakarta-xmlbind-annotations</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>jetty-http</code>, <code>jetty-security</code>, <code>jetty-server</code>, and <code>jetty-util</code> libraries are upgraded to version 12.1.15.</p></li><li><p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p></li><li><p>The <code>asm</code> library is upgraded to version 9.11.1.</p></li><li><p>The <code>jakarta.annotation-api</code> library is upgraded to version 3.0.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li></ul></div></div></td><td><div><div><p>W-24406484, W-24624675, W-24779276, W-3300013</p></div></div></td></tr></tbody></table>

## 5.0.5

**October 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The Apache CXF libraries (<code>cxf-core</code>, <code>cxf-rt-wsdl</code>, <code>cxf-rt-ws-rm</code>, <code>cxf-rt-ws-security</code>, <code>cxf-rt-frontend-simple</code>, <code>cxf-rt-frontend-jaxws</code>, and <code>cxf-rt-transports-http</code>) are upgraded to version 4.1.9.</p></li><li><p>The <code>kotlin-stdlib</code> library is upgraded to version 2.4.21.</p></li></ul></div></div></td><td><div><div><p>W-24406484</p></div></div></td></tr></tbody></table>

## 5.0.4

**September 26, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These library are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache CXF libraries (<code>cxf-core</code>, <code>cxf-rt-frontend-jaxws</code>, <code>cxf-rt-transports-http</code>, <code>cxf-rt-management</code>, <code>cxf-rt-ws-security</code>, <code>cxf-rt-ws-rm</code>, <code>cxf-rt-security-saml</code>, and <code>cxf-rt-security</code>) are upgraded to version 4.1.8.</p></li><li><p>The <code>neethi</code> library is upgraded to version 3.2.4.</p></li><li><p>The <code>jackson-databind</code>, <code>jackson-core</code>, <code>jackson-dataformat-xml</code>, <code>jackson-datatype-jsr310</code>, and <code>jackson-module-jakarta-xmlbind-annotations</code> libraries are upgraded to version 2.22.3.</p></li><li><p>The <code>woodstox-core</code> library is upgraded to version 7.2.2.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p></li><li><p>The <code>bcprov-jdk18on</code>, <code>bcpkix-jdk18on</code>, and <code>bcutil-jdk18on</code> libraries are upgraded to version 1.86.</p></li><li><p>The <code>jetty-http</code>, <code>jetty-security</code>, <code>jetty-server</code>, and <code>jetty-util</code> libraries are upgraded to version 12.0.39.</p></li><li><p>The <code>spring-core</code>, <code>spring-beans</code>, <code>spring-context</code>, and <code>spring-expression</code> libraries are upgraded to version 6.2.19.</p></li><li><p>The <code>httpclient5</code> library is upgraded to version 5.6.4.</p></li><li><p>The <code>httpcore5</code> and <code>httpcore5-h2</code> libraries are upgraded to version 5.4.3.</p></li><li><p>The <code>commons-collections</code> 3.2.2 transitive dependency is removed from <code>commons-beanutils</code>.</p></li></ul></div></div></td><td><div><div><p>W-24262985, W-24137088, W-3300013</p></div></div></td></tr></tbody></table>

## 5.0.3

**August 26, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>cxf-core</code>, <code>cxf-rt-frontend-jaxws</code>, <code>cxf-rt-transports-http</code>, and <code>cxf-rt-management</code> libraries are upgraded to version 4.2.3 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23441630</p></div></div></td></tr></tbody></table>

## 5.0.2

**August 20, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>SSL handshake errors no longer occur when you deploy the connector in an air-gapped or network-restricted environment.</p></div></div></td><td><div><div><p>W-23409290</p></div></div></td></tr></tbody></table>

## 5.0.1

**July 22, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>cxf</code> library is upgraded to version 4.2.2.</p></li><li><p>The <code>jackson</code> library is upgraded to version 2.22.1.</p></li><li><p>The <code>woodstox-core</code> library is upgraded to version 7.2.1.</p></li><li><p>The <code>kotlin-stdlib</code> library is upgraded to version 2.4.0.</p></li><li><p>The <code>jakarta.xml.bind-api</code> library is upgraded to version 4.0.5.</p></li><li><p>The <code>jaxb-runtime</code> library is upgraded to version 4.0.9.</p></li><li><p>The <code>jakarta.xml.ws-api</code> library is upgraded to version 4.0.3.</p></li><li><p>The <code>jakarta.activation-api</code> library is upgraded to version 2.1.4.</p></li></ul></div></div></td><td><div><div><p>W-23452701</p></div></div></td></tr></tbody></table>

## 5.0.0

**May 30, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>springframework</code> library is upgraded to version 6.2.18.</p></li><li><p>The <code>jackson-databind</code> and <code>jackson-dataformat-xml</code> libraries are upgraded to version 2.21.3.</p></li><li><p>The <code>cxf-core</code> library is upgraded to 4.2.0.</p></li><li><p>The <code>woodstox-core</code> library is upgraded to version 7.2.0.</p></li><li><p>The <code>stax2-api</code> library is upgraded to version 4.3.0.</p></li><li><p>The <code>cryptacular</code> library is upgraded to version 1.3.0.</p></li><li><p>The <code>dom4j</code> library is upgraded to version 2.2.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>commons.lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.0.</p></li><li><p>The <code>commons-beanutils</code> library is upgraded to version 1.11.0.</p></li><li><p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p></li><li><p>The <code>kotlin-stdlib</code> library is upgraded to version 2.1.21.</p></li><li><p>The <code>xmlsec</code> library is upgraded to version 4.0.4.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.6.0-jre.</p></li><li><p>The <code>jakarta.xml.bind-api</code> library is upgraded to version 4.0.2.</p></li><li><p>The <code>jaxb-runtime</code> library is upgraded to version 4.0.5.</p></li><li><p>The <code>jakarta.xml.ws-api</code> library is upgraded to version 4.0.2.</p></li><li><p>The <code>jakarta.jws-api</code> library is upgraded to version 3.0.0.</p></li><li><p>The <code>jakarta.xml.soap-api</code> library is upgraded to version 3.0.2.</p></li><li><p>The <code>jakarta.activation-api</code> library is upgraded to version 2.1.3.</p></li><li><p>The <code>jackson-module-jaxb-annotations</code> library is replaced by the <code>jackson-module-jakarta-xmlbind-annotations</code> library.</p></li></ul></div></div></td><td><div><div><p>W-21709983, W-20579615</p></div></div></td></tr><tr><td><div><div><p>The FuelSDK dependency is removed. Core connector operations are now migrated to localized, compile-time generated classes to eliminate external classpath and transitive library conflicts in your Mule applications.</p></div></div></td><td><div><div><p>W-20826329</p></div></div></td></tr></tbody></table>

## 4.1.7

**January 31, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now correctly throws the <code>SFDC-MARKETING-CLOUD:INVALID_INPUT</code> error instead of <code>MULE:UNKNOWN</code> by resolving a reflection issue when running on Java 17.</p></div></div></td><td><div><div><p>W-20729302</p></div></div></td></tr><tr><td><div><div><p>The connector now correctly deploys the Mule application even if the configured authentication URL is invalid or unreachable during application startup.</p></div></div></td><td><div><div><p>W-19601304</p></div></div></td></tr></tbody></table>

## 4.1.6

**June 29, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>spring-context</code> and <code>spring-beans</code> libraries are upgraded to version 5.3.39 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-18881961</p></div></div></td></tr></tbody></table>

## 4.1.5

**June 26, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>cxf-core</code> library is upgraded to version 3.5.10 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-18142881</p></div></div></td></tr></tbody></table>

## 4.1.4

**February 24, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>org.springframework</code> dependencies are upgraded to version 5.3.5 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-17517223</p></div></div></td></tr><tr><td><div><div><p>The payload remains case-sensitive after upgrading the fasterxml library versions.</p></div></div></td><td><div><div><p>W-17506325</p></div></div></td></tr></tbody></table>

## 4.1.3

**October 28, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer incorrectly throws an error if you define a local WSDL file.</p></div></div></td><td><div><div><p>W-16862135</p></div></div></td></tr></tbody></table>

## 4.1.2

**September 19, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>org.apache.cxf</code> libraries are upgraded to version 3.5.9 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-16783690</p></div></div></td></tr></tbody></table>

## 4.1.1

**July 24, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The proxy configuration is now also used when downloading the WSDL file.</p></div></div></td><td><div><div><p>W-16063541</p></div></div></td></tr></tbody></table>

## 4.1.0

**April 24, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Bouncy Castle library (bcprov-jdk15on) is removed to address security vulnerabilities.</p></div></div></td><td><div><div><p>W-15310626</p></div></div></td></tr></tbody></table>

## 4.0.0

**February 20, 2024**

### What’s New

- The connector now supports multiple child organizations by specifying the **Account Id** field.

- The `SFDC-MARKETING-CLOUD:THROTTLED` error is removed.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.5.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 3.2.13

**January 12, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 3.2.12

**February 15, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer makes an extra API request for the <strong>Retrieve entities</strong> operation.</p></div></div></td><td><div><div><p>W-12487851</p></div></div></td></tr></tbody></table>

## 3.2.11

**January 23, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer throws an error when filtering null values.</p></div></div></td><td><div><div><p>W-12404291</p></div></div></td></tr><tr><td><div><div><p>The Apache CXF Core dependency is upgraded to version 3.5.5 to fix reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12390525</p></div></div></td></tr><tr><td><div><div><p>The Commons-IO dependency is upgraded to version 2.11.0 to fix reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12390525</p></div></div></td></tr></tbody></table>

## 3.2.10

**December 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-11991934</p></div></div></td></tr></tbody></table>

## 3.2.9

**November 9, 2022**

### What’s New

- The com.fasterxml.jackson.core library is upgraded to version 2.14.0.

- The com.fasterxml.woodstox:woodstox-core library is upgraded to version 6.4.0.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12029613</p></div></div></td></tr><tr><td><div><div><p>The com.fasterxml.woodstox:woodstox-core library is upgraded to version 6.4.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12029613</p></div></div></td></tr></tbody></table>

## 3.2.8

**September 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now properly handles null properties.</p></div></div></td><td><div><div><p>W-11807779</p></div></div></td></tr></tbody></table>

## 3.2.7

**June 20, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer contains a policy violation in the <code>sizeof-agent</code> transitive dependency.</p></div></div></td><td><div><div><p>W-11282445</p></div></div></td></tr></tbody></table>

## 3.2.6

**June 9, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Spring Beans library from <code>org.springframework:spring-beans:5.3.18</code> to <code>org.springframework:spring-beans:5.3.20</code>.</p></div></div></td><td><div><div><p>W-11226200</p></div></div></td></tr><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the CXF RT Transports HTTP library from <code>cxf-rt-transports-http:jar:3.3.5</code> to <code>cxf-rt-transports-http:jar:3.5.2</code>.</p></div></div></td><td><div><div><p>W-11220137</p></div></div></td></tr></tbody></table>

## 3.2.5

**April 20, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Mule SOAP Engine library from <code>org.mule.connectors:mule-soap-engine:1.3.2</code> to <code>org.mule.connectors:mule-soap-engine:1.6.9</code>.</p></div></div></td><td><div><div><p>W-10920502, W-10927724</p></div></div></td></tr><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920505</p></div></div></td></tr><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Spring Framework library from <code>org.springframework:spring-context:5.1.6.RELEASE</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></div></div></td><td><div><div><p>W-11001897</p></div></div></td></tr><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Bouncy Castle library from <code>org.bouncycastle:bcprov-jdk15on:1.67</code> to <code>org.bouncycastle:bcprov-jdk15on:1.70</code>.</p></div></div></td><td><div><div><p>W-11001900</p></div></div></td></tr></tbody></table>

## 3.2.4

**January 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>com.fasterxml.jackson.core:jackson-databind:2.11.3</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code>.</p></div></div></td><td><div><div><p>CONN-9832</p></div></div></td></tr></tbody></table>

## 3.2.3

**December 7, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by removing the transitive dependency for the <code>com.google.code.gson:gson:2.8.5</code> library.</p></div></div></td><td><div><div><p>CONN-9296</p></div></div></td></tr></tbody></table>

## 3.2.2

**October 21, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the XMLSec library from <code>org.apache.santuario:xmlsec:2.1.4</code> to <code>org.apache.santuario:xmlsec:2.2.3</code>.</p></div></div></td><td><div><div><p>CONN-8996</p></div></div></td></tr></tbody></table>

## 3.2.1

**June 10, 2021**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Expired token did not refresh properly for the **On new object** and **On modified object**
  sources. (SE-20989)

- Fixed a vulnerability issue by upgrading the Bouncycastle dependency
  `org.bouncycastle:bcprov-jdk15on:1.65` to `org.bouncycastle:bcprov-jdk15on:1.67`. (CONN-8332)

## 3.2.0

**June 2, 2021**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### New Features

- The **Since** parameter for sources supports date values included in a time zone.

- The sources return values for all of the object fields.

### Fixed Issues

- The **On Modified Objects** source did not support all of the objects listed in the dropdown. The
  source uses the **Modified Date** field, which is not retrievable for all objects. The dropdown is
  now filtered to display only objects that retrieve the **Modified Date** field. (SE-20516)

- There was a connection error while deploying the connector in a closed environment without
  internet access. To fix this, the connector resources now include an
  ``etframework.wsdl`and `ETFrameworkFault.xsd``. (SE-19993)

## 3.1.6

**March 24, 2021**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- The connector threw `INVALID_INPUT` errors after the app restarted in Anypoint Runtime Manager.
  (SE-19926)

- The connector did not reconnect after it encountered a network disruption. (SE-20010)

## 3.1.5

**November 17, 2020**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- The **Retrieve** operation did not throw an exception when the query didn’t execute succcessfully.
  (SE-18218)

- Fixed a vulnerability issue by upgrading the Jackson Databind dependency
  `com.fasterxml.jackson.core:jackson-databind:2.10.3` to
  `com.fasterxml.jackson.core:jackson-databind:2.11.3`.

## 3.1.4

**October 6, 2020**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Misleading errors appeared in DEBUG mode. (SE-17810)

## 3.1.3

**September 9, 2020**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed a vulnerability issue by upgrading the Commons-IO dependency `commons-io:commons-io:2.4` to
  `commons-io:commons-io:2.7`

## 3.1.2

**August 10, 2020**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Encountered an ArrayIndexOutOfBoundsException when executing the Update operation. (SE-16999)

- Fixed a vulnerability issue by upgrading the Apache CXF dependency
  `org.apache.cxf:cxf-rt-transports-http:3.3.0` to `org.apache.cxf:cxf-rt-transports-http:3.3.5`

## 3.1.1

**July 23, 2020**

Salesforce Marketing Cloud Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- Fixed the NewObject and ModifyObject input sources to correctly parse date values that have the
  format `yyyy-MM-dd’T’HH:mm:ss`. (CONN-1620)

- Fixed the following vulnerability issues:

  - Updated the Commons Codec dependency `commons-codec:commons-codec:1.13` to
    `commons-codec:commons-codec:1.14`

  - Excluded the Bouncy Castle dependency `org.bouncycastle:bcprov-jdk15on` from
    `org.mule.connectors:mule-soap-engine:1.3.2` and `org.cryptacular:cryptacular:1.2.4`

  - Excluded the Bouncy Castle dependency `org.bouncycastle:bcprov-jdk15on` from
    `org.cryptacular:cryptacular:1.2.4`

## 3.1.0

**June 16, 2020**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

The connector did not support parameter expressions for the Service URL parameter. (SE-16129)

## 3.0.4

**May 29, 2020**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

The Upsert operation sent an API request with the wrong SOAP action. The operation now uses the SOAP
Update action. (SE-16073)

## 3.0.3

**May 7, 2020**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- The OAuth access token was not refreshed correctly when it expired. (SE-15630)

- Upgraded the following dependency versions to fix vulnerability issues:

  - Jackson Databind `com.fasterxml.jackson.core:jackson-databind:2.9.3` upgraded to
    `com.fasterxml.jackson.core:jackson-databind:2.10.0`

  - Cryptacular `org.cryptacular:cryptacular:1.1.1` upgraded to `org.cryptacular:cryptacular:1.2.4`

  - Apache CXF Core `org.apache.cxf:cxf-core:3.3.0` upgraded to `org.apache.cxf:cxf-core:3.3.6`

  - Apache CXF RT Management `org.apache.cxf:cxf-rt-management:3.3.1` upgraded to
    `org.apache.cxf:cxf-rt-management:3.3.6`

  - Woodstox Core `com.fasterxml.woodstox:woodstox-core:5.0.3` upgraded to
    `com.fasterxml.woodstox:woodstox-core:6.1.1`

  - Commons Bean Utils `commons-beanutils:commons-beanutils:1.9.2` upgraded to
    `commons-beanutils:commons-beanutils:1.9.4`

  - Dom4j `org.dom4j:dom4j:2.1.1` upgraded to `org.dom4j:dom4j:2.1.3`

  - Commons Codec `commons-codec:commons-codec:1.11` upgraded to `commons-codec:commons-codec:1.13`

  - XMLSec `org.apache.santuario:xmlsec:2.1.2` upgraded to `org.apache.santuario:xmlsec:2.1.5`

## 3.0.2

**April 2, 2020**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- The OAuth Connection Provider did not refresh the access token when it expired. (SE-13371)

- The connector could not retrieve the DataExtensionObject if the column name contained spaces in
  the Where clause or in the selected fields. (CONN-4183)

## 3.0.1

**December 18, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Fixed Issues

- When using the `upsert` operation, the connector sent an incorrect request to the API. It changed
  the request from UpdateRequest to CreateRequest. (SE-14064)

## 3.0.0

**October 31, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.2.1 and later</p></td></tr></tbody></table>

### Features

- Added the OAuth client credentials connection provider to enable the use of the OAuth mechanism
  for authentication.

- Removed FuelSDK and used Mule HTTP client to perform the SOAP requests to the API.

## 2.2.0

**October 1, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>v1.2.2</p></td></tr></tbody></table>

### Fixed Issues

- Fixed a bug where sensitive information was displayed in logs by making logging optional. You can
  enable logging by using the new `Enable Soap Logging` parameter in the connector configuration.
  (SE-13059)

## 2.1.5

**August 8, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>v1.2.2</p></td></tr></tbody></table>

### Features

- Upgraded the File Connector dependency to version 1.3.0. (CONN-2523)

### Fixed Issues

- The Salesforce Marketing Cloud Connector was throwing the UNKNOWN error on an invalid query. The
  error handling has been improved and now, when a query is invalid, the correct exception is
  thrown. (SE-12523)

## 2.1.4

**May 29, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>v1.2.2</p></td></tr></tbody></table>

### Fixed Issues

- Salesforce Marketing Cloud Connector did not parse queries correctly. The connector now translates
  an SOQL query correctly when including a clause in parentheses. (SE-11721)

## 2.1.3

**May 6, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>v1.2.2</p></td></tr></tbody></table>

### Fixed Issues

- SFMC (Salesforce Marketing Connector) no longer erroneously appends a timestamp to the value in a
  SQL statement(SE-11603).

- Now works with Mule 4.2.0 and Java 11. Added the following missing dependencies:
  com.sun.xml.messaging.saaj:saaj-impl:1.5.1, javax.ws.rs:javax.ws.rs-api:2.1.1 and
  javax.xml.ws:jaxws-api:2.3.1

## 2.1.2

**March 11, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>v1.2.2</p></td></tr></tbody></table>

### Fixed Issues

- Cannot connect to Salesforce Marketing: com.ctc.wstx.exc.WstxEOFException: Unexpected EOF in
  prolog. This issue was fixed by wrapping the thrown exception with a more readable one,
  SFDC-MARKETING-CLOUD:UNKNOWN.

## 2.1.1

**February 7, 2019**

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>1.2.2</p></td></tr></tbody></table>

### Fixed Issues

- Fixed error in parser date.

## 2.1.0

**November 20, 2018**

The Salesforce Marketing Cloud connector is compatible with:

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>Fuel SDK</p></td><td><p>1.2.2</p></td></tr></tbody></table>

### Features

- Support for Salesforce Marketing Cloud API v43 based on Fuel SDK v1.2.2.

## 2.0.0

**January 19, 2018**

Release notes for the Salesforce Marketing Cloud connector.

### Compatibility

The Salesforce Marketing Cloud connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>Exact Target API</p></td><td><p>v145.3</p></td></tr></tbody></table>

### Features

- Configure Create - Calls the "Configure" command with "Create" as the action attribute when
  connected to the Marketing Cloud SOAP web service.

- Configure Delete - Calls the "Configure" command with "Delete" as the action attribute when
  connected to the Marketing Cloud API SOAP web service.

- Configure Update - Calls the "Configure" command with "Update" as the action attribute when
  connected to the Marketing Cloud API SOAP web service.

- Create - Creates a new object on the Marketing Cloud API web server.

- Delete - Deletes an existing object on the Marketing Cloud API web server.

- Perform get max count - Calls the "Perform" command with "GetMaxCount" as the action attribute
  when connected to the Marketing Cloud API SOAP web service.

- Perform start - Sends a "Perform" command having "Start" as an action attribute when connected to
  the Marketing Cloud API SOAP web service.

- Perform stop - Sends a "Perform" command having "Stop" as an action attribute when connected to
  the Marketing Cloud API SOAP Web service.

- Retrieve - Retrieves objects from the Marketing Cloud API web server in a SQL query-like fashion.

- Schedule start - Calls the "Schedule" command with "Start" as the action attribute when connected
  to the Marketing Cloud API SOAP web service.

- Update - Updates an existing object on the Marketing Cloud API web server.

- Upsert - Creates an object if the object does not already exist, or delete an existing object on
  the Marketing Cloud API web server. This operation is achieved by using "Create" method of the
  Marketing Cloud API SOAP API.

### Fixed Issues

This is the first version of the connector, thus no fixes were required; there are only new
features.

### Known Issues

#### Providing a Subclass as Type To a Complex Field

Some objects have complex fields that represent a base class from Salesforce Marketing. So, if
instead of the base class, you want to pass a subclass of it as value to that field, that is not
possible because the connector is not recognize the fields that do not belong to the base class. You
must manually map those fields in Transform Message and add a field named "concreteClassType" with
the name of the subclass as value. For more information and an example, read the connector guide.

#### Retrieving Fields From a Hierarchy Not Possible

Querying fields that are lower than level 1 in the hierarchy is not supported by the API. For
example,queries like `Select Attributes.Name from Subscriber` because Name is at level 2 in the
hierarchy.

#### Server Results that Contain an Automation Object Structure Cause Exception to Be Thrown

When performing operations on an Automation object, the result of the operation causes an exception
to be thrown because the response has a field that cannot be parsed by the API. To bypass this, make
those types of operations asynchronous.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
