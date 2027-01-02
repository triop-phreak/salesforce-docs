---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44b50c5c64d266b950ae2c23706ae54453f948fa5ff156ead0a628200e40aaa2
title: Configure SSL for JDBC Connections
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/jdbc_ssl_config.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/jdbc_ssl_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4490e3698ca523867c8239585b75406e07e610fa44647988ffd5cd14db916de
description: Configure one-way and two-way SSL for JDBC connections in Tableau.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure SSL for JDBC Connections

Many JDBC connectors support one-way (standard) SSL, and some support two-way SSL. For those that don’t have explicit support using Tableau, you may be able to enable it with customization. There are different ways that SSL can be configured for both types, and you can use the method that makes the most sense for your environment.

**Note**: For Tableau Cloud, if your server certificate is not signed by a common public root CA, and you don't have the option to embed the certificate, you can use Tableau Bridge. This will allow you to configure certificates and private keys as needed.

## One-Way SSL for JDBC Connections

If you are using regular (one-way) SSL with a JDBC based connector, and you have self-signed certificates, or certificates that are signed by a non-public certificate authority (CA), then you will need to configure trust for your certificate.

With Tableau, you can configure one-way SSL trust for JDBC connections using one of these methods:

- [Embed a certificate](#Embed)
- [Install a certificate in the system trust store](#Install)
- [Use custom driver properties](#Custom)

### Embed a certificate

Some connectors support embedding the certificate in the workbook or data source. If that is available, then you can use Tableau Desktop to embed the CA certificate.

![Configure SSL Certificate dialog box with a prompt to select a public SSL certificate. ](/tableau/current/en-us/pro/desktop/en-us/Img/examples_oracle_req_ssl.png)

### Install a certificate in the system trust store

If embedding is not available, you will need another way to configure trust. Also, it may be easier to do this than to embed the certificate in every workbook. Instructions are included for Windows, Mac, and Linux platforms below.

#### For Windows:

You can install your CA or self-signed certificate in the Windows root CA trust store. The Java Runtime looks for trusted CAs in the system root trust store. It does not look in the intermediate certificate storage.

**Note:** If you have installed your root CA, but are still having trouble making connections, it may be caused by missing intermediate certificates. While the TLS standard requires that servers send all certificates in their chain except the root certificate, not all servers are compliant. If your server doesn’t send the intermediate certificates, you can either fix the server to properly forward intermediate certificates or install the intermediate certificates in the root trust store. Alternatively, you could choose to embed certificates in the data source or configure a trust store with driver properties.

1. In Windows, search for "certificates".
2. Select **Manage computer certificates**.
3. From the **Action** menu, select **All Tasks**, and then, depending on Windows version, do one of the following:
    - Select **Import** and then select **Local Machine**.
    - Select **Find Certificates**.
4. Browser to find your certificate file.
5. Import into "Trusted Root Certificate Authorities".

#### For Mac:

To install a custom certificate on a Mac, follow these steps to import the certificate into the "System" keychain.

**Note:** Loading certificates from keychain on Mac works for most, but not all, drivers. For other drivers, you may need to use a .properties file to configure the trust store. For more information, see [Customize and Tune Connections](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm).

1. Go to [https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac).
2. Import the certificate into the "System" keychain (not "System Roots").
3. Enable trust as follows:
    1. In the Keychain App, right-click the new certificate.
    2. Select **Get Info**.
    3. In the dialog, open the **Trust** section, and then select **When using this certificate always trust**.

#### For Linux:

Many Linux distributions will generate a trust store in Java format from the system certificates. You may need to install Java from the package manager for this file to be created.

This allows the JRE to use the same certificates as the operating system.

Note: Tableau Server looks for this file in the standard locations:  
`/etc/ssl/certs/java/cacerts   /etc/pki/java/cacerts`

This file should:

- Contain all trusted CAs and self-signed certificates.
- Contain only public keys.
- Be in JKS format.
- Be readable by the Tableau unprivileged user ("run as user").
- Use default JKS password "changeit"

To install a custom CA or self-signed certificate, see the documentation for your distribution. Run the appropriate commands to generate the key store. For example:

update-ca-certificates

### Use custom driver properties

You can customize JDBC connection options, including the location of the trust store, with a .properties file. This is a plain-text file containing key-value pairs for each connection parameter.

For example, lines in this properties file are being used to configure trust settings:

javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
javax.net.ssl.trustStoreType=JKS  
javax.net.ssl.trustStorePassword=_password_

**Note**: For details on specific property settings, see the documentation for your driver.

When you create the file and save it to the correct location, the properties in the file are applied to all JDBC connections to the same data source type.

If you use the generic "[Other Database (JDBC)](https://help.tableau.com/current/pro/desktop/en-us/examples_otherdatabases_jdbc.htm)" connector, you can specify a .properties file directly in the connection dialog.

For more information, see [](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)[Customize and Tune Connections](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm).

## Two-Way SSL for JDBC Connections

Some JDBC connections, such as Postgres, can also be configured to use two-way SSL authentication. This can be configured by using a .properties file to specify the locations and details of the trust store and keys.

### Use a .properties file to configure the client certificate and private key

**Note**: For Tableau Cloud, if you require two-way SSL and your connector doesn't have an option to embed the keys, you will need to use Tableau Bridge and set up the SSL configuration there.

1. Modify the .properties file to reflect the key store and trust store settings. Use the following as an example. Be sure to replace “My\_Folder” for the location of your files and “<password>” with your own password. Paths on OSX and Linux need only a single "/" to separate.
    
    javax.net.ssl.trustStore=C:\\\\My\_Folder\\\\truststore.jks  
    javax.net.ssl.trustStoreType=JKS  
    javax.net.ssl.trustStorePassword=<password>  
    javax.net.ssl.keyStore=C:\\\\My\_Folder\\\\keystore.jks  
    javax.net.ssl.keyStoreType=JKS  
    javax.net.ssl.keyStorePassword=_password_
2. Save the .properties file to the appropriate datasources folder, depending on the Tableau product. If you are unsure, see the complete list of possible directories in [Customize and Tune a Connection](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm).
3. If you publish to Tableau Server, ensure that you install the .properties file, truststore.jks, and keystore.jks in the right locations for each Tableau Server node.

If you use this method, you don't need to upload certificates and key via the SSL dialog. Instead, simply click Require SSL. This causes the JDBC connector to read the locations of the key store and trust store from the .properties file.

## Troubleshooting

Issues with using SSL often are related to incorrect certificate configuration.

One way to begin narrowing down the source of the issue is to verify what certificates are in use and where they are installed. With OpenSSL CLI tools installed, you can use the `s_client` command:

openssl s\_client -connect hostname:port -showcerts

Replace `hostname` and `port` with the proper values for the system you are testing. When executed, this command will attempt to create an SSL connection, and then display the certificates sent from the server.

Some databases have a custom TLS handshake, and openssl supports a couple of those directly. As of the latest version those are postgres and mysql. If you are connecting to a postgres or mysql compatible database, and you have problems with the command above, you can try using the -starttls option to enable the protocol used by your database. For example:

openssl s\_client -connect hostname:port -showcerts -starttls postgres

For more information about troubleshooting with OpenSSL, see [Using OpenSSL s\_client commands to test SSL connectivity](https://docs.pingidentity.com/solution-guides/standards_and_protocols_use_cases/htg_use_openssl_to_test_ssl_connectivity.html). You can find the full documentation for OpenSSL s\_client in [OpenSSL Documentation](https://docs.openssl.org/master/man1/openssl-s_client/).

### See also

- [Require SSL for Oracle JDBC Connections](https://help.tableau.com/current/pro/desktop/en-us/jdbc_oracle_ssl_config.htm#Require%20SSL%20for%20Oracle%20JDBC%20Connections) - Installation instructions for adding trusted SSL certificates to Oracle JDBC connections.
- [Oracle JDBC Connections with SSL](https://help.tableau.com/current/pro/desktop/en-us/jdbc_oracle_ssl_config.htm)