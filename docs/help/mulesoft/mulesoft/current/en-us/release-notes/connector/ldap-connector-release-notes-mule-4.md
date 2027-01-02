---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a1eb18d55690de9148f34f20793bcefb98d2f0a43d57fe5e177f0e9ba8774778
title: LDAP Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/ldap-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/ldap-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58b9ac8359eab7f47928803d74b5e88c8249736b49724378c53beb2648620695
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# LDAP Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Lightweight Directory Access Protocol (LDAP) is an open, vendor-neutral,
industry standard application protocol for accessing and maintaining distributed directory
information services over an Internet Protocol (IP) network. The LDAP connector allows Mule
applications to interact with LDAP servers.

Guide: [LDAP Connector User Guide](https://docs.mulesoft.com/ldap-connector/latest/)

## 3.7.5

**December 10, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Secure SSL connections no longer fail when LDAP bind and subsequent operations run on different Mule threads, such as in Anypoint Studio Debug mode.</p></div></div></td><td><div><div><p>W-23766781</p></div></div></td></tr><tr><td><div><div><p>The Guava library is upgraded to version 33.8.0-jre to address the <code>CVE-2026-118042</code> security vulnerability.</p></div></div></td><td><div><div><p>W-24926997</p></div></div></td></tr></tbody></table>

## 3.7.4

**November 16, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Guava library is upgraded to version 33.7.2-jre to address the <code>CVE-2026-102554</code> security vulnerability.</p></div></div></td><td><div><div><p>W-24406484</p></div></div></td></tr></tbody></table>

## 3.7.3

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

## 3.7.2

**August 30, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

## 3.7.1

**July 20, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>javax.naming.NameNotFoundException</code> errors during attribute schema lookups no longer log full stack traces at the <code>WARN</code> level. They are now logged at the <code>DEBUG</code> level, and missing attribute definitions are cached to prevent repeated logging and excessive log growth.</p></div></div></td><td><div><div><p>W-23129795</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.google.guava:guava</code> library is upgraded to version 33.6.0-jre.</p></li><li><p>The <code>org.slf4j:slf4j-api</code> library is upgraded to version 2.0.18.</p></li><li><p>The <code>org.jetbrains:annotations</code> library is upgraded to version 26.1.0.</p></li></ul></div></div></td><td><div><div><p>W-23129795</p></div></div></td></tr></tbody></table>

## 3.7.0

**June 5, 2026**

### What’s New

- You can now use the new **Secure SSL Configuration** type instead of **SSL Configuration** type to
  establish secure connections. The **SSL Configuration** type was deprecated because it relied on
  global JVM environment configurations and could not support FIPS-compliant truststore types
  required under FIPS 140-3 environments.

- The **Secure SSL Configuration** type includes the new **TLS Context** field. Use this field to
  configure BCFKS truststores and the Bouncy Castle FIPS provider within your Mule applications.

  For more information, refer to
  [Secure SSL Configuration Type](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-reference#secure-ssl-configuration-type).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This release includes general security fixes.</p></div></div></td><td><div><div><p>W-21526999</p></div></div></td></tr></tbody></table>

## 3.6.1

**November 7, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Connection management logging messages now reflect connection pooling behavior instead of indicating connections are closed.</p></div></div></td><td><div><div><p>W-19678434</p></div></div></td></tr></tbody></table>

## 3.6.0

**September 25, 2024**

### What’s New

- LDAP Connector now returns `LDAP:SECURITY` error when attempting to establish an insecure
  connection (Basic Authentication configuration) in environments that require FIPS 140-2 compliance
  (mule.security.model=fips140-2). For sources or connection tests prior to deployment, an
  associated `LDAPException` message is thrown, ensuring LDAP connections meet advanced security
  requirements in regulated environments​.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

## 3.5.6

**January 26, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

## 3.5.5

**October 17, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.google.guava library is upgraded to version 32.0.1-jre to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-13844853</p></div></div></td></tr></tbody></table>

## 3.5.4

**April 18, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now handles pagination from the LDAP server.</p></div></div></td><td><div><div><p>W-12980985</p></div></div></td></tr></tbody></table>

## 3.5.3

**April 6, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The trust store custom configuration no longer overrides the default JVM trust store.</p></div></div></td><td><div><div><p>W-12282743</p></div></div></td></tr></tbody></table>

## 3.5.2

**February 13, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Paged Result Search</strong> operation no longer throws an NPE when the operation uses <code>MaxResult</code> with SSL connections.</p></div></div></td><td><div><div><p>W-12233513</p></div></div></td></tr></tbody></table>

## 3.5.1

**November 22, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Search</strong> operation no longer throws an NPE when the operation uses <strong>Page Size</strong> with SSL connections.</p></div></div></td><td><div><div><p>W-11987427</p></div></div></td></tr></tbody></table>

## 3.5.0

**March 14, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### What’s New

- You can now configure a custom truststore for SSL and TLS configurations by using the new **Custom
  Truststore Path** and **Custom Truststore Password** fields.

  For information about using these new fields, see the
  [LDAP Connector Reference](https://docs.mulesoft.com/ldap-connector/latest/ldap-connector-reference).

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now configure a custom truststore with the connector.</p></div></div></td><td><div><div><p>SE-24432</p></div></div></td></tr></tbody></table>

## 3.4.2

**January 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector did not pick up the Truststore when a resource related path is provided.</p></div></div></td><td><div><div><p>SE-24211</p></div></div></td></tr></tbody></table>

## 3.4.1

**December 2, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Search</strong> operation now returns results that contain attributes with no values.</p></div></div></td><td><div><div><p>SE-23679</p></div></div></td></tr></tbody></table>

## 3.4.0

**June 30, 2021**

### Compatibility

LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### New Features

- Added support for LDAPS (LDAP over SSL), which consists of a new connection provider called **SSL
  Connection Provider**.

## 3.3.2

**June 8, 2021**

### Compatibility

LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- LDAP triggers were not receiving results after the first poll when using Open LDAP or MS AD.
  (SE-20905, SE-20906)

## 3.3.1

**March 31, 2021**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

An NPE was thrown while getting total results in a paged search. (SE-20290)

## 3.3.0

**December 11, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

Improved LDAP exception handling by adding an `LDAP:OPERATION_NOT_COMPLETED` error type. (SE-18048)

## 3.2.6

**September 18, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

Fixed the issue that caused the connector to hang while trying to close the TLS context. (SE-17272)

## 3.2.5

**September 7, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Fixed a security vulnerability. (CONN-6899)

## 3.2.4

**August 25, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Several LDAP Connector operations did not escape metacharacters. (SE-17144)

## 3.2.3

**July 3, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Fixed issue where BIND operation of LDAP Connector was not properly parsing MS Active Directory
  GUID and SID values. (SE-16010)

## 3.2.2

**June 16, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Fixed issue where LDAP Connector was not properly processing MS Active Directory GUID and SID
  values. (SE-16010)

## 3.2.1

**May 4, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- The connector now filters the DN attributes correctly. (SE-15744)

- Fixed all reported vulnerabilities.

## 3.2.0

**April 2, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Features

- The connector now supports the display of entity attributes as objects, containing the attribute
  metadata, depending on a property(Show attributes as objects) in the connector
  configuration(SE-15218).

## 3.1.6

**February 3, 2020**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

Fixed the issue where type definitions were missing, which made search results different for Mule 3
and Mule 4. (SE-14621)

## 3.1.5

**October 22, 2019**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Anypoint Studio displayed an error message when an optional field was left unspecified. (SE-12729)

## 3.1.4

**June 24, 2019**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Mule LDAP Connector Search and Lookup Search didn’t return multi-value fields as arrays when they
  were built with a single value. (SE-11864)

## 3.1.3

**April 23, 2019**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- Fixed an issue regarding transformation of an LDAPEntry to a string which was causing
  java.lang.ArrayIndexOutOfBoundsException.

## 3.1.2

**February 20, 2019**

Release notes for version 3.1.2 of the LDAP connector.

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Features

This release improves the quality of the code by refactoring and adding comments.

## 3.1.1

**October 26, 2018**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Fixed Issues

- The connector failed when the `authentication` parameter was not set. This was fixed and now it
  works as expected.

## 3.1.0

**September 13, 2017**

### Compatibility

The LDAP Connector is compatible with:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Java</p></td><td><p>1.8</p></td></tr><tr><td><p>LDAP</p></td><td><p>v3</p></td></tr><tr><td><p>OpenLDAP</p></td><td><p>2.4.x</p></td></tr></tbody></table>

### Features

- The connector now has 2 triggers one for new objects and one for modified objects. Using these 2
  triggers one can receive notifications if ldap entries are created or updated since the app was
  started or since a configured timestamp that can be specified when configuring the trigger.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
