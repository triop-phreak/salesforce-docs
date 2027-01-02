---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 013b8c745527097524acb0f92d8196628f190328c15e5551bddbf21de0149c8d
title: FIPS 140-3 Compliance Support in Government Cloud
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gov-cloud/gov-cloud-fips-140-3-support.md
canonical_url: https://docs.mulesoft.com/gov-cloud/gov-cloud-fips-140-3-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 767b825db481844c1b13d2e42c011801bf67e19c8f7eb67cfdee0b33444af44d
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud
latest: true
---
---
product: MuleSoft Government Cloud
keywords: fips, certifications, security, fips-140-3, government cloud
---

# FIPS 140-3 Compliance Support in Government Cloud

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure Mule runtime engine (Mule) to run in a Federal Information Processing Standard (FIPS)
140-3 certified environment in MuleSoft Government Cloud.

Where the application runs determines what you configure.

- [Configure FIPS 140-3 for CloudHub](#cloudhub-fips1403). CloudHub runs the Mule runtime. Select a
  FIPS 140-3 runtime image.

- [Configure FIPS 140-3 for Hybrid Standalone and On-Premises](#hybrid-standalone-fips1403). A host
  that you manage runs the Mule runtime. Configure the host for FIPS 140-3.

## Meet FIPS 140-3 Requirements

FIPS 140-3 support in MuleSoft Government Cloud requires:

- Mule runtime engine 4.9.17 or later

- Java 17 or later

- Keystores and truststores in `BCFKS` format. See
  [Convert Keystores to BCFKS](#fips-140-3-compliant-keystore-formats).

- Connectors tagged `fips-140-3-verified` in Anypoint Exchange. See
  [Confirm Connector Compliance](#connectors-compatibility).

- TLS 1.2 and TLS 1.3. See [Review FIPS 140-3 Cipher Suites](#fips-140-3-compliant-cipher-suites).

[FIPS 140-3](https://csrc.nist.gov/publications/detail/fips/140/3/final) is the US government
security standard that requires compliant parties to use only cryptographic algorithms and
techniques certified by NIST.

## Review FIPS 140-3 Cipher Suites

FIPS 140-3 mode enables this set of cipher suites. FIPS 140-3 requires TLS 1.3 and TLS 1.2. Earlier
TLS versions aren’t supported.

CloudHub enables the set in the runtime image. On a host that you manage, the set is in
`$MULE_HOME/conf/tls-fips140-3.conf`.

### TLS 1.3 Cipher Suites

- TLS\_AES\_128\_GCM\_SHA256

- TLS\_AES\_256\_GCM\_SHA384

- TLS\_AES\_128\_CCM\_SHA256

- TLS\_AES\_128\_CCM\_8\_SHA256

### TLS 1.2 Cipher Suites

- TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_GCM\_SHA256

- TLS\_ECDHE\_RSA\_WITH\_AES\_128\_GCM\_SHA256

- TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_GCM\_SHA384

- TLS\_DHE\_RSA\_WITH\_AES\_256\_GCM\_SHA384

- TLS\_ECDHE\_RSA\_WITH\_AES\_256\_GCM\_SHA384

- TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA384

- TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_CBC\_SHA384

- TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_CBC\_SHA

- TLS\_ECDHE\_RSA\_WITH\_AES\_128\_CBC\_SHA

- TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_CBC\_SHA

- TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA

## Configure FIPS 140-3 for CloudHub

You deploy the application from the Government Cloud control plane. CloudHub runs Mule runtime.
Select a FIPS 140-3 runtime image.

### Prepare the Application

Before you deploy to a `-fips1403` runtime:

- Update MuleSoft connectors, modules, and extensions to versions that support the FIPS 140-3
  runtime. In Anypoint Exchange, use assets tagged `fips-140-3-verified`.

- Use FIPS-approved cryptography in custom and partner-built connectors and modules.

- Convert application keystores and truststores to `BCFKS`. See
  [Convert Keystores to BCFKS](#fips-140-3-compliant-keystore-formats).

### Select a FIPS 140-3 Runtime

Deploy or update the application on Mule runtime engine 4.9.17 or later image whose name includes
the `-fips1403` suffix.

See the [CloudHub Runtime Release Notes](https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes)
for the current image for each patch.

### Deploy with the Mule Maven Plugin

Set `muleVersion` to `4.9-java17-fips1403` in the `cloudHubDeployment` configuration in `pom.xml`.
CloudHub selects the latest patch for that runtime when you deploy.

<cloudHubDeployment>
  <muleVersion>4.9-java17-fips1403</muleVersion>
</cloudHubDeployment>

See
[Deploy Applications to CloudHub Using the Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub)
for the rest of the deployment configuration.

### Confirm FIPS 140-3 Is Active

In Runtime Manager, open the application and select the **Runtime** tab. **Runtime version**
includes the `-fips1403` suffix when the application runs on a FIPS 140-3 runtime. For example,
`4.9.21:5-fips1403` identifies a FIPS 140-3 runtime.

### Review TLS Protocol Support

CloudHub sets TLS 1.2 and TLS 1.3 in the CloudHub runtime image. A CloudHub application uses both
protocols. See [Review FIPS 140-3 Cipher Suites](#fips-140-3-compliant-cipher-suites).

For application TLS contexts, see [Configure TLS in Mule](https://docs.mulesoft.com/mule-runtime/latest/tls-configuration).

## Configure FIPS 140-3 for Hybrid Standalone and On-Premises

You deploy the application from the Government Cloud control plane. A host that you manage runs Mule
runtime for Hybrid Standalone and on-premises deployments. Configure the host for FIPS 140-3 on your
schedule.

Use a FIPS license from the license `.zip` file provided by MuleSoft. The non-FIPS license isn’t
valid for FIPS mode.

### Move from FIPS 140-2

Apply the differences from a FIPS 140-2 runtime, then install BC-FJA and set `wrapper.conf` in the
procedure on this page.

- Replace the FIPS 140-2 Bouncy Castle provider (typically 1.x FIPS) with BC-FJA 2.1.2.

- In `wrapper.conf`, set `mule.security.model` to `fips140-3`. The FIPS 140-2 value is `fips140-2`.

- Use `$MULE_HOME/conf/tls-fips140-3.conf`. Remove references to the FIPS 140-2 TLS configuration
  file.

- Remove cipher suites that are FIPS 140-2-only or aren’t FIPS 140-3 compliant. Use the cipher
  suites in [Review FIPS 140-3 Cipher Suites](#fips-140-3-compliant-cipher-suites).

- Convert `PKCS12` or `JKS` keystores and truststores to `BCFKS` when the application still uses
  those formats. Set `type="bcfks"`.

- Use connectors tagged `fips-140-3-verified`. Remove connectors that are verified only for FIPS
  140-2.

- Restart Mule and confirm in the startup logs that FIPS 140-3 security mode is enabled.

### Move from Non-FIPS

Install BC-FJA. Add the `wrapper.conf` properties. Convert keystores to `BCFKS` and update each
`tls:context`.

### Install BC-FJA

This procedure uses BC-FJA 2.1.2. If you use a different
[certified security provider](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules),
see that provider’s documentation for configuration instructions.

Install and configure BC-FJA with Java 17 or later.

1.  Verify that you are using Java 17 or later and `JAVA_HOME` is set.

2.  Download the BC-FJA 2.1.2 provider files from
    [the Bouncy Castle website](https://www.bouncycastle.org/fips-java/).

3.  Copy the required JAR files to the `$MULE_HOME/lib/boot` folder:

    bc-fips-2.1.2.jar bcutil-fips-2.1.5.jar bctls-fips-2.1.22.jar bcpkix-fips-2.1.10.jar

4.  Configure the security providers in the `$JAVA_HOME/conf/security/java.security` file:

    security.provider.1=org.bouncycastle.jcajce.provider.BouncyCastleFipsProvider
    security.provider.2=org.bouncycastle.jsse.provider.BouncyCastleJsseProvider fips:BCFIPS
    security.provider.3=SUN

    > [!NOTE] On ARM64 (AArch64), keep `SUN` as `security.provider.3`. The FIPS provider doesn’t
    > supply the `SecureRandom` algorithms that the JVM expects on that architecture
    > (`NativePRNGBlocking:SUN` and `DRBG:SUN`). The JVM fails during startup, before Mule writes
    > logs, if `SUN` isn’t registered. This limitation applies to Government Cloud FIPS 140-3
    > runtimes. See the same note in
    > [FIPS 140-3 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-3-compliance-support).

5.  Configure the key manager and trust manager algorithms in the same `java.security` file:

    ssl.KeyManagerFactory.algorithm=PKIX ssl.TrustManagerFactory.algorithm=PKIX

### Run Mule in FIPS Security Mode

After you install BC-FJA, configure Mule to run in FIPS 140-3 mode:

1.  Open `wrapper.conf` in `$MULE_HOME/conf`.

2.  Add the properties. Replace `<n>` with the next sequential number in the file:

    \# Enable FIPS 140-3 security mode wrapper.java.additional.<n>=-Dmule.security.model=fips140-3

    # Enable Bouncy Castle approved-only mode

    wrapper.java.additional.<n>=-Dorg.bouncycastle.fips.approved\_only=true

    # Required for Java 17+ module access

    wrapper.java.additional.<n>=--add-opens=java.base/sun.security.provider=org.bouncycastle.fips.core

    # For Mule 4.9.17 or later: set keystore type to BCFKS

    wrapper.java.additional.<n>=-Dmule.keystore.type=BCFKS

3.  In a clustered environment, add the cluster encryption key:

    wrapper.java.additional.<n>=-Dmule.cluster.network.encryption.key={your-encryption-key}

4.  Save your changes and start Mule.

When Mule launches, the startup logs show that FIPS 140-3 security mode is enabled. Mule restricts
protocol negotiation to the cipher suites in
[Review FIPS 140-3 Cipher Suites](#fips-140-3-compliant-cipher-suites).

### Set TLS Protocols on the Host

To change the TLS protocols or cipher suites, edit `$MULE_HOME/conf/tls-fips140-3.conf`. Use the
cipher suites in [Review FIPS 140-3 Cipher Suites](#fips-140-3-compliant-cipher-suites).

## Convert Keystores to BCFKS

Keystores or truststores in Mule apps are often formatted as `PKCS12` or `JKS`. Convert them to
`BCFKS` for FIPS 140-3.

1.  Download the `bc-fips-2.1.2.jar` file from the
    [Bouncy Castle website](https://www.bouncycastle.org/download/bouncy-castle-java-fips/).

2.  Convert a keystore to `BCFKS`:

BC\_FIPS\_JAR=${MULE\_HOME}/lib/boot/bc-fips-2.1.2.jar # Replace with a correct path
OLD\_KEYSTORE="keystore.jks" # Replace with the keystore to convert OLD\_PASSWD="changeit" # Replace
with the keystore password NEW\_KEYSTORE="keystore.bcfks" # Replace with the new keystore
NEW\_PASSWD="changeit" # Replace with the new keystore password

keytool -importkeystore \\ -providerclass org.bouncycastle.jcajce.provider.BouncyCastleFipsProvider
\\ -providerpath ${BC\_FIPS\_JAR} \\
 -srckeystore  ${OLD\_KEYSTORE} -srcstoretype JKS -srcstorepass
${OLD\_PASSWD} \\
 -destkeystore ${NEW\_KEYSTORE} -deststoretype BCFKS -deststorepass ${NEW\_PASSWD}

> [!NOTE] If the source keystore is `PKCS12`, set `-srcstoretype` to `PKCS12` in the `keytool`
> command.

1.  Update the TLS configuration in the Mule configuration file to use the new keystore or
    truststore:

<tls:context> <tls:key-store type="bcfks" path="server.bcfks" password="changeit"
keyPassword="changeit" alias="default" /> <tls:trust-store type="bcfks" path="client.bcfks"
password="changeit" /> </tls:context>

## Confirm Connector Compliance

Only connectors tagged as `fips-140-3-verified` in Anypoint Exchange are certified for use in FIPS
140-3 environments. To check compliance in Exchange before deploying:

1.  Open Anypoint Exchange.

2.  Search for the connector.

3.  Check for the `fips-140-3-verified` tag.

## Tips and Limitations

- Not all encryption schemes and signatures are FIPS 140-3 compliant. If your app uses a
  non-approved algorithm, you might see a runtime error such as:

      Could not find encryption algorithm '<algorithm-name>'.
      You are running in FIPS mode, so please verify that
      the algorithm is compliant with FIPS.

- Different environments can have different security configurations. Test before deploying to
  production.

## See Also

- [Security in MuleSoft Government Cloud](https://docs.mulesoft.com/gov-cloud/gov-cloud-security)

- [Standalone Mule Support](https://docs.mulesoft.com/gov-cloud/gov-cloud-standalone)

- [Government Cloud Overview](https://docs.mulesoft.com/gov-cloud/)
