---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2afa74a0e02596ee58e2c9269d65c12bd6bb4de88ba82c3993c3fbbf95970176
title: Snowflake Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/snowflake-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/snowflake-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cf7d4a23f2b09b6c8a39d07aecf5f53044a3fb4d912680141d53db3293af0ba0
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Snowflake Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category: Select

Anypoint Connector for Snowflake (Snowflake Connector) enables you to connect with your Snowflake
instance to load data, run queries in Snowflake tables, and sync data with external business
applications.

Guide: [Snowflake Connector User Guide](https://docs.mulesoft.com/snowflake-connector/latest/)

## 2.0.0

**November 19, 2026**

### What’s New

- Snowflake Connector 2.0 requires Snowflake JDBC driver 4.4.1. Use the full `snowflake-jdbc` jar,
  or `snowflake-jdbc-fips` in a FIPS environment. JDBC 3.x drivers aren’t supported. Replace the
  shared JDBC driver library in your application. For more information, see
  [Using Anypoint Studio to Configure Snowflake Connector](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-studio#configure-source).

- Key-pair authentication resolves **Private Key File Path** from an absolute path, a path relative
  to the Mule runtime working directory, or the application classpath. A classpath resource inside a
  jar is copied to an owner-only temporary file. A missing file fails connection initialization. If
  **Private Key Password** is set, the connector throws `PrivateKeyLoadException`. If **Private Key
  Password** isn’t set, the connector throws `IllegalStateException` with the message
  `Unable to resolve private key file`. For more information, see
  [Key-pair Connection](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference#key-pair-connection).

- If you set the JDBC driver system property `net.snowflake.jdbc.enableBouncyCastle`, use
  `net.snowflake.jdbc.useBundledBouncyCastleForPrivateKeyDecryption` instead. JDBC 4.x ignores the
  old property. The new property defaults to `true`. The connector decrypts an encrypted private key
  itself and doesn’t read this property.

- The pooling profile **Max Wait** value is now applied as the pool checkout timeout, in
  milliseconds. Previously, a non-zero **Max Wait** was ignored, so an exhausted pool waited
  indefinitely. A non-zero **Max Wait** now fails the checkout with `SNOWFLAKE:CONNECTIVITY` after
  the wait elapses. A **Max Wait** of `0` still waits indefinitely. For more information, see
  [Snowflake Db Pooling Profile](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference#SnowflakeDbPoolingProfile).

- The **On Table Row** source skips a row when the watermark column is null, instead of failing the
  poll with a `NullPointerException`. A watermark value that isn’t serializable is logged and
  skipped, and the poll continues with the remaining rows. For more information, see
  [On Table Row](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference#Listener).

For more information about how to upgrade, see
[Upgrading and Migrating Snowflake Connector to 2.x](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>4.4.1 (<code>snowflake-jdbc</code> or <code>snowflake-jdbc-fips</code>)</p></td></tr><tr><td><p>BouncyCastle FIPS</p></td><td><p>2.1.3 (bc-fips) and 2.1.13 (bcpkix-fips)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The Guava library is upgraded to version 33.8.0-jre.</p></li><li><p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p></li><li><p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p></li><li><p>The <code>bcpkix-fips</code> library is upgraded to version 2.1.13.</p></li></ul></div></div></td><td><div><div><p>W-24779276, W-24406484, W-24624675, W-3300013</p></div></div></td></tr></tbody></table>

## 1.4.2

**September 29, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0 (Standard) or FIPS-certified driver (for FIPS environments)</p></td></tr><tr><td><p>BouncyCastle FIPS</p></td><td><p>2.1.3 (bc-fips) and 2.1.10 (bcpkix-fips)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>c3p0</code> library is upgraded to version 0.14.2 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 1.4.1

**August 5, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0 (Standard) or FIPS-certified driver (for FIPS environments)</p></td></tr><tr><td><p>BouncyCastle FIPS</p></td><td><p>2.1.3 (bc-fips) and 2.1.10 (bcpkix-fips)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The BouncyCastle FIPS (bc-fips) library is upgraded to version 2.1.3 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-23441735</p></div></div></td></tr></tbody></table>

## 1.4.0

**December 20, 2025**

### What’s New

- FIPS 140-3 Compliance Support:  
  This release introduces comprehensive FIPS 140-3 compliance support, including:

  - Automatic FIPS mode detection via the `mule.security.model` system property

  - Smart BouncyCastle FIPS (BCFIPS) security provider registration with safety controls

  - Support for FIPS-certified Snowflake JDBC driver

  - Prevention of unauthorized JVM security configuration modifications in FIPS mode

  - Two configuration options: Configure BCFIPS in `java.security` (recommended) or enable
    auto-registration with explicit authorization

- TLS 1.3 Support:  
  Enhanced security with modern TLS 1.3 protocol support for Snowflake connections

- Security Provider Management:  
  Improved security provider registration logic with validation-first approach to prevent conflicts
  in regulated environments

For detailed FIPS configuration instructions, see
[Configuring FIPS 140-3 for Snowflake Connector](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-fips-config).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0 (Standard) or FIPS-certified driver (for FIPS environments)</p></td></tr><tr><td><p>BouncyCastle FIPS</p></td><td><p>2.1.2 (bc-fips) and 2.1.10 (bcpkix-fips)</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Security provider registration now validates whether BCFIPS already exists before attempting modifications, preventing conflicts in production environments.</p></td><td><p>W-20533642</p></td></tr><tr><td><p>In FIPS-enabled environments, automatic BCFIPS registration is disabled by default and requires explicit authorization via the <code>mule.snowflake.fips.bcfips.autoregister</code> system property.</p></td><td><p>W-20533642</p></td></tr><tr><td><p>Enhanced error handling and logging for cryptographic operations during private key authentication.</p></td><td><p>W-20533642</p></td></tr></tbody></table>

## 1.3.2

**May 17, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>mule-db-client</code> dependency is upgraded to version 1.6.18.</p></td><td><p>W-18449673</p></td></tr></tbody></table>

## 1.3.1

**April 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>mule-db-client</code> dependency now uses the latest GA version (1.6.17) instead of a SNAPSHOT version.</p></td><td><p>W-14218425</p></td></tr><tr><td><p>The connection tag is now in the <code>Company_Product</code> format.</p></td><td><p>W-17999498</p></td></tr><tr><td><p>Basic Snowflake Connection now includes a message stating it will be deprecated soon.</p></td><td><p>W-18115315</p></td></tr></tbody></table>

## 1.3.0

**February 24, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release includes general security fixes.</p></td><td><p>W-17796452</p></td></tr><tr><td><div><div><p>The BCFIPS provider is now added internally and is no longer a provided dependency.</p></div><div><p>If you added the BCFIPS provider in previous versions of Snowflake Connector, you must now remove <code>bcprov-jdk18on-1.8.0.jar</code> and <code>bcpkix-jdk18on-1.8.0.jar</code> from the <code>JAVA_VM_FOLDER/jre/lib/ext</code> folder. Then, remove the corresponding security provider entry from the <code>java.security</code> configuration file.</p></div></div></td><td><p>W-17796452</p></td></tr><tr><td><p>Bouncy Castle security provider is now registered while running MUnit test cases in Anypoint Studio.</p></td><td><p>W-17670180</p></td></tr></tbody></table>

## 1.2.1

**September 11, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.18.0</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Copy into table</strong> operation now processes the <code>PARSE_HEADER</code> parameter correctly.</p></td><td><p>W-15961512</p></td></tr></tbody></table>

## 1.2.0

**March 5, 2024**

### What’s New

- This connector now supports Key-pair authentication.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.14.4</p></td></tr></tbody></table>

## 1.1.3

**January 31, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.14.2</p></td></tr></tbody></table>

## 1.1.2

**June 30, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr><tr><td><p>Snowflake JDBC</p></td><td><p>3.14.2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Optimized the connector to improve its overall stability and performance.</p></td><td><p>W-11244962</p></td></tr></tbody></table>

## 1.1.1

**June 6, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Max Idle Time</strong> field in the Snowflake Db Pooling Profile type now has the default value of <code>10800</code> instead of <code>0</code> to match the conditions set by Snowflake.</p></td><td><p>W-11235605</p></td></tr></tbody></table>

## 1.1.0

**January 11, 2022**

### What’s New

- Added the **On Table Row** source. For more information, refer to the
  [Snowflake Connector Reference Guide](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference#Listener).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

## 1.0.1

**June 11, 2021**

### Compatibility

Snowflake Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Fixed Issues

- Fixed an issue with some exported packages from the `mule-db-client` library to avoid potential
  conflicts with other connectors.

## 1.0.0

**June 8, 2021**

### Compatibility

Snowflake Connector is compatible with these software versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 or 11</p></td></tr></tbody></table>

### Features

New connector.

For a list of supported configurations and operations, see the Snowflake Connector Reference Guide.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
