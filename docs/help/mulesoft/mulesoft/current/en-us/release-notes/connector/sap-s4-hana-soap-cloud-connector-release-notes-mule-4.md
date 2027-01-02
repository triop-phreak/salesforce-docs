---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbbcfaa8591f3f387f7a8070992032af921377493789f5c50de36f0bd0ed5071
title: SAP S/4HANA SOAP Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/sap-s4-hana-soap-cloud-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/sap-s4-hana-soap-cloud-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0a6eeff386163f5d6f3635efa518935269fdbf7d48a615a72a03bd371894bc89
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# SAP S/4HANA SOAP Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for SAP S/4HANA SOAP Connector provides full support to execute operations on SAP
S/4HANA’s SOAP APIs.

Guide: [SAP S/4HANA SOAP Connector User Guide](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/)

## 3.0.1

**December 8, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.9.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>wss4j-ws-security-dom</code> and <code>wss4j-ws-security-common</code> libraries are upgraded to version 4.0.3.</p></li><li><p>The <code>jackson-databind</code> and <code>jackson-dataformat-xml</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>saaj-impl</code> library is upgraded to version 3.0.6.</p></li><li><p>The <code>joda-time</code> library is upgraded to version 2.15.1.</p></li></ul></div></div></td><td><div><div><p>W-24708338, W-24743336, W-3300013</p></div></div></td></tr></tbody></table>

## 3.0.0

**November 9, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- SAML and XACML (OpenSAML) support is no longer included.

- The connection timeout unit XML attribute is now `connectionTimeoutTimeUnit`. Version 2.6 used
  `connectionTimeoutUnit`. The service discovery timeout unit XML attribute is now
  `serviceDiscoveryTimeoutTimeUnit`. Version 2.6 used `serviceDiscoveryTimeoutUnit`. For more
  information, see
  [Config](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#s4hana-soap).

- The new **Metadata resolution timeout** (`metadataResolutionTimeout`) and **Metadata Resolution
  Timeout Time Unit** (`metadataResolutionTimeoutTimeUnit`) fields set how long the connector waits
  to retrieve WSDL and schema documents. The timeout defaults to `5` minutes. For more information,
  see
  [Basic Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_BasicAuthentication),
  [Certificate Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_CertificateAuthentication),
  and
  [Oauth2 Client Credentials Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_Oauth2ClientCredentialsAuthentication).

- The **Invoke** operation and the **Outbound Message Listener** source now include an **Encoding**
  field so you can override the configuration encoding for that operation or source. For more
  information, see
  [Invoke](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Invoke) and
  [Outbound Message Listener](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#OutboundMessageListener).

- The **Invoke** operation can now throw `S4HANA-SOAP:NOT_FOUND` and `S4HANA-SOAP:UNAUTHORIZED`. For
  more information, see
  [Invoke](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Invoke).

- **Proxy configuration** is on the **Proxy** tab. Choose the `default` child or the `NTLM` child of
  `proxy-config`. **NTLM Domain** applies only to `NTLM` and is required for that proxy type. For
  more information, see
  [Default](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Default) and
  [NTLM](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Ntlm).

- Metadata keys are stored only after every configured WSDL validates. A duplicate message type name
  fails resolution and does not leave a partial metadata cache.

- Custom SOAP handlers or interceptors that depend on Apache CXF 3 or WSS4J 2 must be updated for
  Apache CXF 4.2.4 and WSS4J 4.0.2.

For more information about how to upgrade, see
[Upgrading and Migrating SAP S/4HANA SOAP Connector to 3.x](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.9.0 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now rejects conflicting character encodings when sources share a listener path and raises <code>SOURCE_SUBSCRIPTION_CONFLICT</code> instead of accepting the configuration. Sources that share a path must use the same encoding. For more information, see <a href="https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#ListenerConfig">Listener Config</a>.</p></div></div></td><td><div><div><p>W-24618521</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>wss4j-ws-security-dom</code> library is upgraded to version 4.0.2.</p></li><li><p>The <code>jackson-databind</code>, <code>jackson-dataformat-xml</code>, and <code>jackson-core</code> libraries are upgraded to version 2.22.4.</p></li><li><p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p></li><li><p>The <code>joda-time</code> library is upgraded to version 2.13.0.</p></li><li><p>The <code>asm</code> library is upgraded to version 9.11.1.</p></li></ul></div></div></td><td><div><div><p>W-24453862, W-24618513, W-24485967, W-24708338, W-3300013</p></div></div></td></tr></tbody></table>

## 2.6.2

**October 9, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>wss4j</code> libraries are upgraded to version 2.4.4.</p></li><li><p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p></li></ul></div></div></td><td><div><div><p>W-24317616, W-24330655</p></div></div></td></tr></tbody></table>

## 2.6.1

**October 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> and <code>com.fasterxml.jackson.core:jackson-core</code> libraries are upgraded to version 2.22.3.</p></li><li><p>The <code>org.springframework:spring-core</code>, <code>org.springframework:spring-context</code>, <code>org.springframework:spring-expression</code>, <code>org.springframework:spring-beans</code>, <code>org.springframework:spring-aop</code>, and <code>org.springframework:spring-jcl</code> libraries are upgraded to version 5.3.39-spring-framework-5.3.49.</p></li><li><p>The <code>org.apache.neethi:neethi</code> library is upgraded to version 3.2.4.</p></li><li><p>The <code>org.apache.httpcomponents.core5:httpcore5</code> and <code>org.apache.httpcomponents.core5:httpcore5-h2</code> libraries are upgraded to version 5.4.3.</p></li><li><p>The <code>org.apache.httpcomponents.client5:httpclient5</code> library is upgraded to version 5.6.4.</p></li><li><p>The <code>org.apache.cxf:cxf-core</code> and <code>org.apache.cxf:cxf-rt-wsdl</code> libraries are upgraded to version 3.6.12.</p></li><li><p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>org.apache.santuario:xmlsec</code> library is upgraded to version 2.3.5.</p></li><li><p>The <code>org.mule.wsdl:mule-wsdl-parser</code> library is upgraded to version 1.4.13.</p></li></ul></div></div></td><td><div><div><p>W-23801100, W-24134445, W-24317616</p></div></div></td></tr></tbody></table>

## 2.6.0

**May 22, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

## 2.5.1

**March 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.2 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The following libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The mule-soap-engine library is upgraded to version 1.8.6.</p></li><li><p>The org.mule.wsdl parser library is upgraded to version 1.4.8.</p></li><li><p>The com.fasterxml.jackson.core library is upgraded to version 2.16.1.</p></li><li><p>The soa-model-core library is upgraded to version 2.0.1.</p></li><li><p>The commons-lang3 library is upgraded to version 3.14.0.</p></li><li><p>The org.apache.wss4j library is upgraded to version 2.4.3.</p></li></ul></div></div></td><td><div><div><p>W-15058671</p></div></div></td></tr></tbody></table>

## 2.5.0

**May 26, 2023**

### What’s New

- The **Listener Config** now contains the new **Security** field which enables you to configure
  message-level web service security for the **Outbound Message Listener** source. The new
  **Security** field enables you to configure or revoke client access, and enable message signature
  verification using X.509 certificates.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.4.5

**October 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.14.0-rc1</code> to fix reported security vulnerabilities.</p></td><td><p>W-11853434</p></td></tr></tbody></table>

## 2.4.4

**June 29, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading <code>org.apache.httpcomponents:httpclient:4.5.4</code> to <code>org.apache.httpcomponents:httpclient:4.5.13</code>.</p></td><td><p>W-11226199</p></td></tr></tbody></table>

## 2.4.3

**May 31, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the <code>spring-beans</code> package from <code>org.springframework:spring-beans:5.3.18</code> to <code>org.springframework:spring-beans:5.3.20</code>.</p></td><td><p>W-11195295</p></td></tr></tbody></table>

## 2.4.2

**April 19, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerability by upgrading the <code>spring-context</code> package from <code>org.springframework:spring-context:5.3.3</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></td><td><p>W-11006018</p></td></tr></tbody></table>

## 2.4.1

**April 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the <code>spring-beans</code> package from <code>org.springframework:spring-beans:5.3.3</code> to <code>org.springframework:spring-beans:5.3.18</code>.</p></td><td><p>W-10920498 and W-10933794</p></td></tr></tbody></table>

## 2.4.0

**March 29, 2022**

### What’s New

- Added two optional parameters which secure the Outbound Message Listener: **Sender Business System
  ID** and **Recipient Business System ID**.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.3.0

**February 28, 2022**

### What’s New

- Added support for X509 SSL client certificates.

- Added support for custom SOAP headers.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

## 2.2.3

**January 13, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>componentcom.fasterxml.jackson.core</code> library to 2.12.6 to address security vulnerabilities.</p></td><td><p>CONN-8945</p></td></tr></tbody></table>

## 2.2.2

**October 26, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector threw a <code>NullPointerException</code> when resolving the metadata of some services.</p></td><td><p>SE-22652</p></td></tr><tr><td><p>Fixed a software vulnerability by upgrading the XMLSec library to <code>org.apache.santuario:xmlsec:2.2.3</code>.</p></td><td><p>CONN-8945</p></td></tr></tbody></table>

## 2.2.1

**April 29, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

Added additional error logging for SOAP requests to make error tracking easier for asynchronous
operations. To enable logging, set the logger named
`com.mulesoft.connector.sap.s4hana.soap.internal.connection` to level `ERROR` or higher.

### Fixed Issues

N/A

## 2.2.0

**March 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

Added WS-Addressing capability.

### Fixed Issues

N/A

## 2.1.4

**Janaury 7, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

Upgraded the Groovy library to version 2.4.8.

### Fixed Issues

N/A

## 2.1.3

**September 4, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

Multiple libraries are updated to the latest versions.

### Fixed Issues

N/A

## 2.1.2

August 7, 2020

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

### Features

N/A

### Fixed Issues

A NullPointerException was thrown when the payload of incoming messages contained additional
whitespaces or was pretty-printed. (SE-16979)

## 2.1.1

**July 14, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

### Features

Upgraded Jackson libraries to the latest version 2.11.1

### Fixed Issues

N/A

### Known Issues

Resolution of metadata keys in the Outbound Message Listener doesn’t work in Anypoint Studio
versions below 7.6.0 (STUDIO-14846)

Outbound Message Listener lacks the access to the BasePath parameter from the HTTP configuration.

## 2.1.0

**June 30**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

### Features

Added the Outbound Message Listener input source, which listens for SAP S/4HANA outbound messages.
(CONN-5914)

### Fixed Issues

N/A

### Known Issues

Resolution of metadata keys in the Outbound Message Listener doesn’t work in Anypoint Studio
versions below 7.6.0 (STUDIO-14846)

Outbound Message Listener lacks the access to the BasePath parameter from the HTTP configuration.

## 2.0.1

**May 15, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

### Features

Updated multiple libraries to the latest version.

### Fixed Issues

N/A

## 2.0.0

**April 2, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

### Features

Added support for OAuth 2.0 client credentials. This new feature breaks backward compatibility.
(CONN-5257)

See
[Upgrade SAP S/4HANA SOAP Connector to 2.0](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-upgrade-migrate)
for information about how to upgrade to the latest version.

### Fixed Issues

N/A

## 1.0.0

**November 22, 2019**

New release of Mule 4 version of the SAP S/4HANA SOAP Connector.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule</strong></p></td><td><div><div><p>4.1.1 and later</p></div></div></td></tr><tr><td><p><strong>SAP S/4HANA SOAP API</strong></p></td><td><div><div><p>v1</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
