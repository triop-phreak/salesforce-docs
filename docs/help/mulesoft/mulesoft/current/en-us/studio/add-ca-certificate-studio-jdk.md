---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb91a43800187e095f1b68e438284f6cea48566e8872fad6b41f7c1dec7e0d8e
title: Add a CA Certificate to the Anypoint Studio JDK
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/add-ca-certificate-studio-jdk.md
canonical_url: https://docs.mulesoft.com/studio/add-ca-certificate-studio-jdk
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8bab13bb3700ad0906f46e524a64749d4c7072926e464420515cd26a54481ef
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Add a CA Certificate to the Anypoint Studio JDK

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a private CA (Certificate Authority) certificate to the JDK truststore that Anypoint Studio uses
for HTTPS connections to Anypoint Platform, Exchange, Maven repositories, and Studio update sites.
Import the certificate when a private certificate authority or an HTTPS-inspecting proxy signs those
connections. If you have Studio open, restart it after you import the certificate.

Studio validates these connections with the JDK that starts Studio. That JDK is either the JDK
bundled with Studio or the JDK you configured with the `-vm` option. The JRE you select for a Mule
project does not validate these connections.

## Locate the Truststore

The truststore file is `lib/security/cacerts` in the home directory of the JDK that starts Studio.
On a Java 8 JDK, the file is `jre/lib/security/cacerts`.

1.  Open the `AnypointStudio.ini` file:

    - On Windows, the file is in the Anypoint Studio installation directory. See
      [Configure Anypoint Studio to Use Your Own JDK (Windows)](https://docs.mulesoft.com/studio/change-jdk-for-studio-wx).

    - On Linux, the file is `/usr/lib/anypointstudio/anypointstudio.ini`. See
      [Configure Anypoint Studio to Use Your Own JDK (Linux)](https://docs.mulesoft.com/studio/change-jdk-for-studio-lx).

    - On macOS, the file is `Contents/Eclipse/AnypointStudio.ini` inside the `AnypointStudio`
      application. See
      [Configure Anypoint Studio to Use Your Own JDK (macOS)](https://docs.mulesoft.com/studio/change-jdk-for-studio-ox).

2.  Find the `-vm` entry. The next line is the Java executable for the JDK that starts Studio.

3.  From that executable, go up to the JDK home directory (the directory that contains `bin`). The
    truststore is `lib/security/cacerts` in that directory.

For example, a Windows `-vm` value of
`plugins/org.mule.tooling.jdk.win32.x86_64_<version>/bin/javaw.exe` uses this truststore:

`plugins/org.mule.tooling.jdk.win32.x86_64_<version>/lib/security/cacerts`

A macOS `-vm` value of
`../Eclipse/plugins/org.mule.tooling.jdk.macosx.x86_64_<version>/Contents/Home/bin/java` uses this
truststore:

`../Eclipse/plugins/org.mule.tooling.jdk.macosx.x86_64_<version>/Contents/Home/lib/security/cacerts`

The bundled JDK is in the `plugins` directory of your Studio installation, in a directory whose name
starts with `org.mule.tooling.jdk`. The directory name includes your operating system and the JDK
plugin version. That version changes with each Studio release.

- Windows: `AnypointStudio\plugins\org.mule.tooling.jdk.win32.x86_64_<version>\lib\security\cacerts`

- macOS on Intel:
  `AnypointStudio.app/Contents/Eclipse/plugins/org.mule.tooling.jdk.macosx.x86_64_<version>/Contents/Home/lib/security/cacerts`

- macOS on Apple silicon:
  `AnypointStudio.app/Contents/Eclipse/plugins/org.mule.tooling.jdk.macosx.aarch64_<version>/Contents/Home/lib/security/cacerts`

On Linux, use the JDK path from the `-vm` entry. The truststore is `lib/security/cacerts` in that
JDK home directory.

If you start Studio with your own JDK, use the `lib/security/cacerts` file in that JDK home
directory. On a Java 8 JDK, use `jre/lib/security/cacerts`.

## Import the Certificate

Get the CA certificate (`.cer` or `.pem`) from your administrator. Use the CA that signed the server
certificate, or the CA of the proxy that inspects HTTPS traffic. If the server presents a
certificate chain, import each certificate in the chain and use a different alias for each file.

1.  From the home directory of the JDK that starts Studio, import the certificate with `keytool`.
    Replace the placeholders with your truststore path, truststore password, alias, and certificate
    file.

    Windows:

    ```none
    bin\keytool -importcert -trustcacerts ^
    -keystore <cacerts_path> ^ (1)
    -storepass <pass> ^ (2)
    -alias <alias> ^ (3)
    -file <certificate_file> (4)
    ```

    macOS and Linux:

    ```bash
    bin/keytool -importcert -trustcacerts \
    -keystore <cacerts_path> \ (1)
    -storepass <pass> \ (2)
    -alias <alias> \ (3)
    -file <certificate_file> (4)
    ```

    <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td><code>cacerts_path</code> is the full path to the <code>cacerts</code> file.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><code>pass</code> is the truststore password. The default password for a JDK <code>cacerts</code> file is <code>changeit</code>.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td><code>alias</code> is the name your certificate gets when you save it in the truststore. For example, <code>corporate-ca</code>.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td><code>certificate_file</code> is the path to the <code>.cer</code> or <code>.pem</code> file.<div><p>When <code>keytool</code> shows <code>Trust this certificate? [no]:</code>, type <code>yes</code>.</p></div><div><p>If <code>keytool</code> cannot write the truststore, run the command prompt as administrator on Windows, or run the same command with <code>sudo</code> on macOS and Linux.</p></div></td></tr></tbody></table>

2.  If you have Studio open, restart it.

## Add the Certificate for Maven

A failed download from a Maven repository in Studio is recorded as
`org.apache.maven.wagon.TransferFailedException` with `PKIX path building failed`. Import the CA
into the JDK from the `-vm` entry. Studio uses that JDK for these downloads, including downloads
from `maven.anypoint.mulesoft.com`.

When you run Maven from a terminal outside Studio, import the certificate into the JDK that starts
that `mvn` command.

To use your own Maven installation inside Studio, see
[Configure Anypoint Studio to Use Your Maven Installation](https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven).

## Troubleshoot Certificate Errors

Exception:
`javax.net.ssl.SSLHandshakeException: sun.security.validator.ValidatorException: PKIX path building failed: sun.security.provider.certpath.SunCertPathBuilderException: unable to find valid certification path to requested target`

Exception:
`javax.net.ssl.SSLHandshakeException: org.eclipse.ecf.internal.ssl.ECFCertificateException: Valid cert chain, but no trust certificate found!`

These errors occur when the JDK that starts Studio connects to Anypoint Platform, Exchange, a Maven
repository, or a Studio update site, and the truststore does not contain the CA or the rest of the
certificate chain. Add the missing certificates to that JDK. If you have Studio open, restart it.

Exception: `java.io.IOException: Keystore was tampered with, or password was incorrect`

This error occurs when the `-storepass` value does not match the `cacerts` password. The default
password for a JDK `cacerts` truststore is `changeit`. A damaged `cacerts` file produces the same
error.

## See Also

- [Configure Anypoint Studio to Connect Through a Proxy Server](https://docs.mulesoft.com/studio/proxy-settings-task)

- [Configure Anypoint Studio to Use Your Own JDK](https://docs.mulesoft.com/studio/change-jdk-for-studio)

- [Use Maven in Anypoint Studio](https://docs.mulesoft.com/studio/use-maven-in-studio)

- [Configure Private Cloud Edition in Anypoint Studio](https://docs.mulesoft.com/studio/pce-configuration)
