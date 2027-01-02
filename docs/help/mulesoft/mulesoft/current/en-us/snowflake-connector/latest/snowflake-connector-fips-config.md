---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: de3c93563c1384dd70fed7f06a2196ad82cacd86af6c9daa95db9ce4af1dc7c0
title: Configuring FIPS 140-3 for Snowflake Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/snowflake-connector/latest/snowflake-connector-fips-config.md
canonical_url: https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-fips-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 370354e27ab014f4c65e20324be1e85403fbcb79167a981176c48a5b739f82a7
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "2.0"
latest: true
---
---
product: Snowflake Connector
version: 2.0
is-latest-version: true
---

# Configuring FIPS 140-3 for Snowflake Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Snowflake Connector supports FIPS 140-3 compliant cryptographic operations through integration with
BouncyCastle FIPS (BCFIPS) security provider. Learn how to configure the connector for
FIPS-compliant environments.

## Before You Begin

Make sure you meet these prerequisites for the configuration:

- Mule Runtime 4.10.0 or later

- Snowflake Connector version 2.0.0 or later

- BouncyCastle FIPS libraries `bc-fips` 2.1.3 and `bcpkix-fips` 2.1.13

- Java 17 or later with FIPS-capable JVM

- Snowflake JDBC driver 4.4.1 FIPS edition (required for FIPS environments)

> [!WARNING] FIPS-Certified JDBC driver required:
>
> Snowflake provides a separate FIPS-certified JDBC driver specifically designed for FIPS 140-3
> compliant environments. If you operate in a FIPS environment, you must use the FIPS-certified
> driver instead of the standard Snowflake JDBC driver.
>
> - Standard driver  
>   `snowflake-jdbc-4.4.1.jar` (for non-FIPS environments)
>
> - FIPS driver  
>   `snowflake-jdbc-fips-4.4.1.jar` (for FIPS environments)
>
> Use the full driver jar. JDBC 3.x drivers aren’t supported by Snowflake Connector 2.0.
>
> The FIPS driver is built with FIPS-certified cryptographic libraries and is validated for use in
> regulated environments. Using the standard driver in a FIPS environment doesn’t meet compliance
> requirements.
>
> For more information on obtaining the FIPS-certified driver, see the
> [Snowflake JDBC Driver documentation](https://docs.snowflake.com/en/developer-guide/jdbc/jdbc).

## Understanding FIPS Mode Detection

Snowflake Connector automatically detects FIPS mode by checking the `mule.security.model` system
property. When this property is set to a value starting with `fips140` (for example, `fips140-3`),
the connector operates in FIPS mode with enhanced security controls.

Example:

```bash
-Dmule.security.model=fips140-3
```

## Configure BCFIPS with the Snowflake Connector

Configure BCFIPS using one of these options:

- [Configure BCFIPS in Java Security](#configure-bcfips-in-java-security)

- [Enable Auto-Registration](#enable-auto-registration)

> [!NOTE] FIPS approved algorithms only:
>
> Regardless of which configuration option you choose, you must configure the system property
> `org.bouncycastle.fips.approved_only=true` to ensure that the BCFIPS security provider operates
> exclusively with FIPS-approved algorithms.
>
> The connector doesn’t set this property automatically. This is a JVM-wide configuration that
> affects all applications and processes running in the JVM. The system administrator must set this
> property manually or through your Mule runtime configuration.
>
> Example:
>
> ```bash
> -Dorg.bouncycastle.fips.approved_only=true
> ```
>
> Without this property, BCFIPS may allow non-FIPS-approved algorithms, which could violate
> compliance requirements in regulated environments.

### Configure BCFIPS in Java Security (Recommended)

Use this option for production environments to:

- Manage security configuration from a central location

- Apply consistently across all applications

- Avoid runtime modifications to security infrastructure

- Follow enterprise security governance practices

Follow these steps:

1.  Locate your Java security configuration file:

    $JAVA\_HOME/jre/lib/security/java.security

2.  Add the BCFIPS provider to the security provider list. Insert it at an appropriate position
    (typically position 1 or 2):

    ```properties
    security.provider.1=org.bouncycastle.jcajce.provider.BouncyCastleFipsProvider
    security.provider.2=sun.security.provider.Sun
    # ... other providers
    ```

3.  Make sure the BCFIPS JAR is available in the JVM classpath or the Mule application’s shared
    libraries.

4.  Restart your Mule runtime instance.

### Enable Auto-Registration

Use this option for environments where modifying `java.security` is not feasible, the connector can
automatically register BCFIPS at runtime.

> [!WARNING] Important security considerations:
>
> - Modifies the JVM-wide security provider configuration
>
> - May conflict with existing security providers
>
> - Requires explicit approval from your security or compliance team
>
> - Should only be used when
>   [configuring BCFIPS in Java Security](#configure-bcfips-in-java-security) is not possible

Follow these steps:

1.  Set the auto-registration system property:

    ```bash
    -Dmule.snowflake.fips.bcfips.autoregister=true
    ```

2.  Make sure FIPS mode is enabled:

    ```bash
    -Dmule.security.model=fips140-3
    ```

3.  The connector automatically registers BCFIPS when establishing the first connection.

Example Mule runtime startup:

```bash
java -Dmule.security.model=fips140-3 \
     -Dmule.snowflake.fips.bcfips.autoregister=true \
     -Dorg.bouncycastle.fips.approved_only=true \
     -jar mule-standalone.jar
```

## Understanding Standard (Non-FIPS) Mode

In standard mode (when `mule.security.model` isn’t set or doesn’t start with `fips140`), the
connector automatically handles BCFIPS registration without requiring additional configuration. This
ensures seamless operation for non-regulated environments.

## System Properties Reference

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Property</th><th>Description</th><th>Values</th><th>Default</th><th>Scope</th></tr></thead><tbody><tr><td><p><code>mule.security.model</code></p></td><td><p>Enables FIPS mode detection</p></td><td><p><code>fips140-3</code>, <code>fips140-2</code>, or any value starting with <code>fips140</code></p></td><td><p>Not set (standard mode)</p></td><td><p>Connector</p></td></tr><tr><td><p><code>mule.snowflake.fips.bcfips.autoregister</code></p></td><td><p>Enables automatic BCFIPS registration in FIPS mode</p></td><td><p><code>true</code>, <code>false</code></p></td><td><p><code>false</code></p></td><td><p>Connector</p></td></tr><tr><td><p><code>org.bouncycastle.fips.approved_only</code></p></td><td><p><strong>REQUIRED for FIPS compliance.</strong> Restricts BCFIPS to use only FIPS-approved algorithms</p></td><td><p><code>true</code>, <code>false</code></p></td><td><p><code>false</code></p></td><td><p><strong>JVM-wide</strong></p></td></tr></tbody></table>

> [!WARNING] The `org.bouncycastle.fips.approved_only` property affects the entire JVM and all
> applications running in it. This property isn’t set by the connector and the system administrator
> must configure it manually.

## Migrate Existing Deployments

You need to assess the current configuration and choose the appropriate configuration method.

### Non-FIPS Environments

Replace the Snowflake JDBC shared library with the full `snowflake-jdbc` 4.4.1 jar. JDBC 3.x drivers
aren’t supported. The connector continues to handle BCFIPS registration in standard mode.

### For FIPS Environments

1.  Assess the current configuration:

    - Verify if BCFIPS is already configured in `java.security`

    - Check for existing BouncyCastle provider registrations

    - Identify the Snowflake JDBC driver in use (standard versus FIPS-certified)

2.  Choose the configuration method:

    - Recommended: [Configure BCFIPS in `java.security`](#configure-bcfips-in-java-security)

    - Alternative: [Enable auto-registration](#enable-auto-registration)

3.  Configure FIPS-certified components:

    - Replace the standard Snowflake JDBC driver with the FIPS-certified driver
      `snowflake-jdbc-fips` 4.4.1

    - Make sure BouncyCastle FIPS libraries `bc-fips` 2.1.3 and `bcpkix-fips` 2.1.13 are available

4.  Update system properties:

    - Add `-Dmule.security.model=fips140-3` (enables FIPS mode detection)

    - Add `-Dorg.bouncycastle.fips.approved_only=true` (Required for FIPS compliance)

    - If using auto-registration, add `-Dmule.snowflake.fips.bcfips.autoregister=true`

5.  Test in Non-Production:

    - Deploy to development or staging environment

    - Verify connectivity and operations

    - Review logs for any security-related warnings

6.  Production deployment:

    - Schedule maintenance window

    - Deploy configuration changes

    - Monitor logs for successful FIPS initialization

    - Validate all Snowflake operations

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure Snowflake Connector](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-studio)

- [Snowflake Connector Reference](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
