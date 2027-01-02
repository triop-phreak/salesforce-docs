---
product: SFTP Connector
version: 2.8
is-latest-version: true
---

# Configure Security Parameters of SSH Connection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following example shows how to configure the Anypoint Connector for SFTP (SFTP Connector) to
override security parameters using Anypoint Studio.

## Create a Configuration Override File

Follow these steps to create the file:

1.  Navigate to your `src/main/resources` folder.

2.  Create a config file, for example, `mule_sshd_config` with the following SSHD content. The file
    follows the format of an `sshd_config` file:

    ```xml
    KexAlgorithms ecdh-sha2-nistp521,ecdh-sha2-nistp384,ecdh-sha2-nistp256,diffie-hellman-group18-sha512,diffie-hellman-group17-sha512,diffie-hellman-group16-sha512,diffie-hellman-group14-sha256
    Ciphers aes128-cbc,aes128-ctr,aes192-cbc,aes192-ctr,aes256-cbc,aes256-ctr
    HostKeyAlgorithms ssh-rsa,rsa-sha2-256,rsa-sha2-512
    MACs hmac-sha1,hmac-sha2-256,hmac-sha2-512
    ```

    ![Contents of the override config file](_images/sftp-override-config-file-contents.png)

3.  Configure the keys and values accordingly. If you do not provide a key, then default values are
    used.

The following example shows the location of the config file within the `src/main/resources` folder:

![Location of the override config file](_images/sftp-override-config-file-location.png)

## Configure the Override File in Anypoint Studio

Follow these steps to configure the override file:

1.  In Studio, navigate to the **Global Elements** tab.

2.  In the Choose Global Type window, type `sftp` in the search bar.

3.  Select **SFTP Config**.

4.  Click **OK**.

5.  Go to the **Advanced** tab.

6.  Under **Security Configuration**, enter `ssh config override file`.

7.  Enter the path to the file, for example: `${app.home}/mule_sshd_config`.

8.  Complete the remaining connection fields.

9.  Click **Test Connection…​**.

10. Click **OK**.

![SFTP Configuration with preferred authentication field set to GSSAPI\_WITH\_MIC](_images/sftp-override-security-parameters.png)

In the **Configuration XML** editor window, the configuration looks like this:

```xml
<sftp:config name="SFTP_Config" doc:name="SFTP Config" >
    <sftp:connection host="localhost" sshConfigOverride="${app.home}/mule_sshd_config">
    </sftp:connection>
</sftp:config>
```

## Verify the Override File Creation

Consider the following points when verifying the file creation:

- Search for the log `Read the config file` and verify that the filename and the configuration
  values fetched from the file are valid.

- Find ignored configs with the log line `Config keys found but ignored`.

- Check that if the connector is unable to locate the file, then it logs
  `Couldn’t locate config file`.

## Configure Hybrid Key Exchange Algorithms

SFTP Connector supports post-quantum cryptography (PQC) for key establishment. It uses hybrid key
exchange in Apache MINA SSHD 2.20.1. These algorithms combine classical cryptography with the
module-lattice-based key-encapsulation mechanism (ML-KEM). SFTP runs over SSH, so TLS 1.3 doesn’t
apply.

Set the `KexAlgorithms` property in the SSH config override file to offer one of these algorithms:

- ML-KEM-768 + X25519: `mlkem768x25519-sha256`

- ML-KEM-768 + NIST P-256: `mlkem768nistp256-sha256`

- ML-KEM-1024 + NIST P-384: `mlkem1024nistp384-sha384`

Before you configure a hybrid algorithm, confirm these prerequisites.

- Install a compatible Bouncy Castle implementation so that the connector can access it at runtime.

- Use a destination SFTP server that supports the algorithms for hybrid key exchange.

- Use a runtime environment, cryptographic libraries, and a security configuration that make the
  algorithms available.

This example offers only the supported hybrid algorithms:

```text
KexAlgorithms mlkem768x25519-sha256,mlkem768nistp256-sha256,mlkem1024nistp384-sha384
```

If you restrict `KexAlgorithms` to these values, the connection fails when the client or the server
doesn’t support any of them.

### Limitations

Hybrid key exchange in SFTP Connector has these limits.

- The connector supports hybrid key exchange only when compatible cryptographic libraries are
  available.

- The connector doesn’t negotiate a hybrid algorithm by default.

- The connector needs a separate compatibility check in environments that use Federal Information
  Processing Standards (FIPS).

- The connector provides post-quantum protection only for key establishment.

- The connector treats SSH authentication and host key signatures as separate security
  considerations.

## See Also

- [SFTP Connector Examples](sftp-examples)
