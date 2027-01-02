---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb79a24ac38ce1744a2ce618953a515f900447d4793692fc9d383bcb510f7149
title: Set Up an SFTP Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sftp/c360-a-set-up-sftp-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sftp-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f2e0179dec685d1be2a282f026144234cfed7b0881750e4a21ae2ab366d9d31
products:
  - Data 360
---
# Set Up an SFTP Connection

Set up an SFTP connection to import data from disparate, siloed sources. Bring CSV or Parquet data files from your SFTP server into Data 360 using SSH to ensure that the data is encrypted in transit.

1.  In Data Cloud, go to **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

    **note:** To create data streams (not activations), choose a connector from the **Source** section.

4.  Select Secure File Transfer (SFTP) and click **Next**.

5.  Enter a connection name, connection API name, and enter the authentication details.

    **important:** Don't include special characters like semicolons in sensitive fields like passwords.

    | Field                 | Description                                                                                                                                                                                                     |
    | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | Authentication Method | Select SSH Private Key or SSH Private Key & Password.                                                                                                                                                           |
    | Username              | The SFTP account used to authenticate the connection.                                                                                                                                                           |
    | Password              | The password to authenticate the user.                                                                                                                                                                          |
    | SSH Private Key       | To secure access, create an SSH key pair consisting of a public key and a private key. The public key is associated with the user on your SFTP server, and the private key is submitted in the SFTP connection. |
    | Passphrase            | Add an optional passphrase to protect your Private Key for additional security.                                                                                                                                 |
    | Host Name             | The SFTP server’s name or address.                                                                                                                                                                              |
    | Port: 22 (default)    | The port that the SFTP server is running on.                                                                                                                                                                    |
    | Parent Directory      | The base directory where your data stream subfolders reside, for example, `doc/datacloud/sftp/`                                                                                                                 |

6.  To review your configuration, click **Test Connection**.

7.  Click **Save**.

After the connection details are accepted, the connection is ready to use and your Data Aware Specialist can create data streams.

If your SFTP server is behind a firewall, see [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) for the needed Data 360 public proxy allowlist entries.

**note:** The SFTP connector connects to SFTP servers on any platform, including AWS Transfer Family. However, the AWS Transfer Family implementation of SFTP can differ from the standard SFTP protocol. These differences can limit some SFTP connector features. If you use AWS, store your data in Amazon S3 and ingest it using the Amazon S3 connector. See [AWS Transfer Family User Guide](https://docs.aws.amazon.com/transfer/latest/userguide/transfer-file.html).

SSH keys consist of a public key and a private key and an optional passphrase. The public key is used on your SFTP server to encrypt the data before sending it to Data 360. The private key is entered in your SFTP connection details. Data 360 uses it to decrypt your data. SSH key-pair generation can be done with multiple SSH key generator utilities. Multiple algorithms are available for key generation and the SFTP connector supports both OpenSSH and RSA up to 4096-bit encryption.

## Create an SSH Key Pair for a Source SFTP Connection

Create an SSH key pair to authenticate a source SFTP connection. Add the public key to your SFTP server for the user that Data 360 uses to connect. Paste the private key in the **SSH Private Key** field when you create the connection. If you set a passphrase, enter it in the **Passphrase** field.

Source SFTP connections support RSA private keys up to 4,096 bits in OpenSSH or PEM format. Don't use Ed25519, PKCS#8, or EC private keys for a source SFTP connection.

### Create an SSH Key Pair on the Command Line

Use OpenSSH on macOS, Linux, or Windows to create an RSA key pair. Choose one of these commands:

```bash
# Create an RSA key in OpenSSH format.
# The private key starts with -----BEGIN OPENSSH PRIVATE KEY-----
ssh-keygen -t rsa -b 4096

# Create an RSA key in PEM format.
# The private key starts with -----BEGIN RSA PRIVATE KEY-----
ssh-keygen -m PEM -t rsa -b 4096
```

When prompted, enter a file name and an optional passphrase. The command creates two files:

- The file without an extension is the private key. Paste its contents, including the `BEGIN` and `END` lines, into the **SSH Private Key** field in Data 360.
- The `.pub` file is the public key. It's a single line that begins with `ssh-rsa AAAA...`. Add its contents to the SFTP server for the user that Data 360 uses to connect. Don't upload this file to Data 360.

Don't run `ssh-keygen -e` unless your SFTP server specifically requires an SSH2 public key. This command changes the public-key format and isn't required for Data 360.

### Create an SSH Key Pair with PuTTYgen

1.  Open PuTTYgen.

2.  For **Type of key to generate**, select **RSA**. Don't select **SSH-1 (RSA)**. For **Number of bits in a generated key**, enter `4096`.

3.  Click **Generate**, and move your mouse over the blank area until the key is created.

4.  (Optional) Enter a passphrase in **Key passphrase** and **Confirm passphrase**.

5.  Select **Conversions** > **Export OpenSSH key**, and save the file. If you didn't enter a passphrase, click **Yes** when PuTTYgen asks you to confirm.

    - Open the saved file in a text editor. Paste its contents, including the `BEGIN` and `END` lines, into the **SSH Private Key** field in Data 360.
    - The file starts with `-----BEGIN RSA PRIVATE KEY-----`, which is a supported format.
    - Don't use **Save private key**, which creates a `.ppk` file that Data 360 doesn't accept.

6.  Copy the entire value in **Public key for pasting into OpenSSH authorized_keys file**. The value starts with `ssh-rsa AAAA`.

    - Add the value to the SFTP server for the user that Data 360 uses to connect.
    - Don't use **Save public key** unless your SFTP server specifically requires an SSH2 public key. **Save public key** saves the key in a different format that most SFTP servers don't accept.

## Set Up Pretty Good Privacy (PGP) Encryption (CSV only)

You can use Salesforce Data 360 to process your PGP data encrypted at rest on your SFTP server. PGP uses a key pair consisting of a public key and a private key. You use the public key to encrypt the data so that it’s secure at rest. Then the recipient uses their private key to decrypt the data.

To create the keys, you use a third-party key-generating software and then create a schema file so that Data 360 can establish the metadata needed to build your data stream and associated data lake object.

1.  Create the PGP keys.

    Multiple key generators are available. These suggested commands have been tested.

    1.  Use gpg --full-generate-key to create the PGP private and public keys.

    2.  Use gpg --output private.asc --armor --export-secret-key \<key userid> to extract the private key in armor format.

2.  Create a schema file to send metadata to Data Cloud.

    To create the file, you extract rows from an existing file to establish the schema. We recommend copying 1,000 rows, up to 20 MB.

    1.  Using a data file that you intend to load into Data Cloud, copy 1,000 rows and save them in a file named schema.csv in the same directory as the data file.

    2.  Initiate the PGP encryption process.

    3.  During the encryption process, your schema.csv file is replaced with a schema.pgp file.

    4.  Add the file to the Parent Directory.

    **note:** You can follow the [record deletion process](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_stream_records_deletion_file.htm&type=5) to delete this schema file.

## Next Step

- [Create an SFTP Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sftp-data-stream.md)

## See Also

- [Knowledge Article: SFTP Target Connection Error](https://help.salesforce.com/s/articleView?id=002424881&type=1)
- [Knowledge Article: Delete Permission For Establishing a Target SFTP Connection](https://help.salesforce.com/s/articleView?id=004052152&type=1)
