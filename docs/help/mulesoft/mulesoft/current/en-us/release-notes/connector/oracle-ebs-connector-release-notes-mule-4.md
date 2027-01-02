---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a65c5c741508198b42354d4fe48ea7c7074ec29f5608120a74343ebc0e38275
title: Oracle EBS 12.1 Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/oracle-ebs-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/oracle-ebs-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3bfd98e87eef43a3f0caaf641c831cc5fb93e29c067c29ddd3af9c137b8a918
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Oracle EBS 12.1 Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Oracle E-Business Suite (Oracle EBS Connector) provides real-time
connectivity to query and update Oracle EBS using web services.

Oracle EBS Connector requires an Enterprise license.

Guide: [Oracle EBS 12.1 Connector](https://docs.mulesoft.com/oracle-ebs-connector/latest/)  
Reference: [Oracle EBS 12.1 Connector Reference](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference)

## 6.0.0

**November 6, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

- PL/SQL and Web Services connections now include separate **Read Timeout**, **Connection Timeout**,
  and **Connection Idle Timeout** fields with corresponding **Read Timeout Unit**, **Connection
  Timeout Unit**, and **Connection Idle Timeout Unit** fields. Each timeout defaults to `30` with a
  unit of `SECONDS`. The PL/SQL **Read Timeout** previously defaulted to `30000` milliseconds, so
  its effective duration remains 30 seconds. HTTP proxy fields remain available for PL/SQL. For more
  information, see
  [PLSQL Connection Type](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#plsql-config_plsql)
  and
  [Web Services Connection Type](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#web-services-config_web-services).

- PL/SQL and Web Services connections now support **TLS Context**. For Web Services, this replaces
  **TrustStore file name**, **TrustStore password**, and **Disable Common Name checking**. For more
  information, see [TLS](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#Tls).

- The source XML elements are now `business-events-listener` and `xml-gateway-outbound-listener`,
  instead of `business-events-source` and `xml-gateway-outbound-source`. For more information, see
  [**Business Events Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#BusinessEventsListener)
  and
  [**XML Gateway Outbound Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#XmlGatewayOutboundListener).

- Payload fields for web service operations, the **Invoke PL SQL** operation, and the **XML
  Gateway** operation now use the Any type, instead of Binary. The **Invoke PL SQL** operation and
  both listeners also return Any. For more information, see
  [**Invoke PL SQL**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#invokePlSql),
  [**Business Events Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#BusinessEventsListener),
  and
  [**XML Gateway Outbound Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#XmlGatewayOutboundListener).

- The redelivery policy now identifies messages with **Message Identifier**. **Use Secure Hash** and
  **Id Expression** are fields of that type. For more information, see
  [Redelivery Policy](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#RedeliveryPolicy)
  and
  [Redelivery Policy Message Identifier](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#RedeliveryPolicyMessageIdentifier).

- The repeatable file-store stream field **Max In Memory Size** is now **In Memory Size**. For more
  information, see
  [Repeatable File Store Stream](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#repeatable-file-store-stream).

- Custom PL/SQL WSDLs now undergo secure validation. DOCTYPE declarations, XInclude, and imports,
  includes, or redefines with nonempty external locations are rejected, whether the locations are
  relative or absolute. Rejected WSDLs cause `ORACLE-EBS:INVALID_WSDL`.

- PL/SQL invocation endpoints now include a trailing slash (`/plsql/<package>/`) to match Oracle EBS
  Integrated SOA Gateway requirements.

- PL/SQL connection retries now retain successfully created SOAP clients after a partial connection
  failure and recreate only missing clients while the connection configuration is unchanged.

- The **Business Events Listener** and **XML Gateway Outbound Listener** now close their consumers
  before their JMS sessions and don’t trigger reconnection when stopped. For more information, see
  [**Business Events Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#BusinessEventsListener)
  and
  [**XML Gateway Outbound Listener**](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-reference#XmlGatewayOutboundListener).

For more information about how to upgrade, see
[Upgrading and Migrating Oracle EBS 12.1 Connector to 6.x](https://docs.mulesoft.com/oracle-ebs-connector/latest/oracle-ebs-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Apache CXF libraries are upgraded to version 4.2.4.</p></li><li><p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>xmlsec</code> library is upgraded to version 4.0.4.</p></li><li><p>The <code>jakarta.xml.bind-api</code> library is upgraded to version 4.0.5.</p></li><li><p>The <code>jaxb-runtime</code> library is upgraded to version 4.0.9.</p></li><li><p>The <code>jakarta.xml.ws-api</code> library is upgraded to version 4.0.3.</p></li><li><p>The <code>jakarta.xml.soap-api</code> library is upgraded to version 3.0.2.</p></li><li><p>The <code>saaj-impl</code> library is upgraded to version 3.0.6.</p></li></ul></div></div></td><td><div><div><p>W-24343213, W-24785934</p></div></div></td></tr></tbody></table>

## 5.3.5

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 5.3.4

**August 21, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Oracle JDBC (<code>ojdbc8</code>) library is upgraded to version 19.32.0.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23441618</p></div></div></td></tr></tbody></table>

## 5.3.3

**July 9, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.14.0.</p></li><li><p>The <code>stax2-api</code> library is upgraded to version 4.3.0.</p></li><li><p>The <code>ojdbc8</code> library is upgraded to version 19.31.0.0.</p></li><li><p>The <code>jaxb-api</code> library is upgraded to version 2.3.1.</p></li><li><p>The <code>jaxb-core</code> library is upgraded to version 2.3.0.1.</p></li><li><p>The <code>jaxb-impl</code> library is upgraded to version 2.3.9.</p></li><li><p>The <code>rt</code> library is upgraded to version 2.3.7.</p></li></ul></div></div></td><td><div><div><p>W-23135027</p></div></div></td></tr></tbody></table>

## 5.3.2

**March 22, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-io</code> library is upgraded to version 2.21.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p></li><li><p>The <code>cryptacular</code> library is upgraded to version 1.2.7.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.13.2.</p></li><li><p>The <code>stax2-api</code> library is upgraded to version 4.2.2.</p></li></ul></div></div></td><td><div><div><p>W-21506502</p></div></div></td></tr></tbody></table>

## 5.3.1

**February 28, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>cfx-core</code> library is upgraded to version 3.5.11.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.15.0.</p></li><li><p>The <code>commons-lang</code> library is upgraded to version 20030203.000129.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li><li><p>The <code>gson</code> library is upgraded to version 2.12.0.</p></li><li><p>The <code>spring-context</code> library is upgraded to version 6.1.20.</p></li><li><p>The <code>spring-core</code> library is upgraded to version 5.3.39-spring-framework-5.3.45.</p></li></ul></div></div></td><td><div><div><p>W-20633605</p></div></div></td></tr></tbody></table>

## 5.3.0

**October 22, 2024**

### What’s New

- This connector is now compatible with Java 17.

- A new external library called **Javax Transaction Library (JTA)** is now required for the **Jms
  Parameter Config** and **Jms Url Config** connection types for Java 17. For Java 8 and 11, the
  external library is not required.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 5.2.5

**June 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><strong>Business events source</strong> no longer fails to reconnect when there are connection issues.</p></div></div></td><td><div><div><p>W-10909180</p></div></div></td></tr></tbody></table>

## 5.2.4

**May 27, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the spring-beans package from <code>org.springframework:spring-beans:5.3.18</code> to <code>org.springframework:spring-beans:5.3.20</code>.</p></div></div></td><td><div><div><p>W-11195294</p></div></div></td></tr></tbody></table>

## 5.2.3

**April 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Spring Context library from <code>componentorg.springframework:spring-context:5.3.18.RELEASE</code> to <code>componentorg.springframework:spring-context:5.3.18.PROVIDED</code>.</p></div></div></td><td><div><div><p>W-11001895</p></div></div></td></tr></tbody></table>

## 5.2.2

**April 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by updating the following libraries:</p></div><div><ul><li><p>Spring Beans <code>componentorg.springframework:spring-beans:5.2.6.RELEASE</code> to <code>componentorg.springframework:spring-beans:5.3.18</code></p></li><li><p>Spring Expression <code>componentorg.springframework:spring-expression:5.2.6.RELEASE</code> to <code>componentorg.springframework:spring-expression:5.3.18</code></p></li><li><p>Spring Core <code>componentorg.springframework:spring-core:5.2.6.RELEASE</code> to <code>componentorg.springframework:spring-core:5.3.18</code></p></li></ul></div></div></td><td><div><div><p>W-10927726, W-10920504, W-10920480</p></div></div></td></tr></tbody></table>

## 5.2.1

**December 2, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector added an extra <code>/</code> to the <code>FND_WEB_SEC</code> service URL.</p></div></div></td><td><div><div><p>SE-23337</p></div></div></td></tr><tr><td><div><div><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9295</p></div></div></td></tr></tbody></table>

## 5.2.0

**April 14, 2021**

### Compatibility

Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Added a new flag (Fix url end point) that overrides the URL to use the URL of the WSDL file.
  (SE-19296)

## 5.1.5

**January 14, 2021**

### Compatibility

Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- The connector did not send headers with some PLSQL operations, which resulted in an SAAJ0131
  HeaderElements must be namespace qualified exception. (SE-19049)

## 5.1.4

**December 29, 2020**

### Compatibility

Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed security vulnerabilities. (CONN-7300)

## 5.1.3

**November 18, 2020**

### Compatibility

Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

The JMS 'test connection' has been fixed.

## 5.1.2

**October 9, 2020**

### Compatibility

Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### New Features

The PL/SQL connection idle timeout is now configurable.

### Fixed Issues

The default value for the connection timeout is 0, which some versions of Mule interpret as zero
wait time before the connection times out. This behavior has changed, so that a value of 0 now means
the wait time for the connection timeout is indefinite.

## 5.1.1

**August 20, 2020**

### Compatibility

The Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### New Features

The connector is now compatible with Java 11.

### Fixed Issues

None.

## 5.1.0

**December 2, 2019**

### Compatibility

The Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

### New Features

PL/SQL connection read timeout is now configurable. (CICD-37)

### Fixed Issues

- Fixed error when the response of an operation contains a null field. (CONN-3284)

- Removed connection exception when the connector is redeployed. (SE-13958)

## 5.0.0

**November 18, 2017**

### Compatibility

The Oracle EBS Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.0 and later</p></td></tr><tr><td><p>Oracle EBS</p></td><td><p>12.1.x</p></td></tr><tr><td><p>Java</p></td><td><p>8</p></td></tr></tbody></table>

### New Features

- Support for SuiteTalk API version 2017.1.

- Added support for Mule 4.

### Fixed Issues

- Business Events now return JSON.

- XML Gateway Outbound metadata was fixed. It now declares its output as XML.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
