---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd4e7d8758411f43175bcd1974e318b7f8dd54f0bccc4a584353ccc412aa41e1
title: Set Up an External FTP File Location with Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_set_up_external_ftp_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_external_ftp_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a6882d5f095c1f5125d2be3cc99168b5b6516dcfe66de3aa300b23b771d3407
description: Transfer files with an external FTP, SFTP, or FTPS site using a file location. The file location contains the site URL, port, and login details that Marketing Cloud Engagement uses to access your site.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up an External FTP File Location with Marketing Cloud Engagement

Transfer files with an external FTP, SFTP, or FTPS site using a file location. The file location contains the site URL, port, and login details that Marketing Cloud Engagement uses to access your site.

To complete this task, you must have administrative permissions to view and manage file locations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud Engagement only supports passive mode connections for FTP interactions.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter file, and then select **File Locations**.
2. Click **Create**.
3. Complete the information in the Properties section.
    1. For **Name**, enter a unique name that’s recognizable when you create an activity in Marketing Cloud Engagement.
    2. For **External Key**, enter a unique key that identifies the file location when using the API.
    3. For **Description**, enter details that help further identify the file location when you create an activity in Marketing Cloud Engagement.
4. Select the location type.
    - External FTP Site
    - External SFTP Site
    - External FTPS Site
5. Complete the location information.
    1. For **URL**, enter the location of the FTP site. This URL must directly open the default directory with no further navigation. For example, sftp.example.com/destinationDirectory.
    2. For **Port**, enter the FTP server port. For FTP and FTPS sites, use Port 21. For SFTP sites, use Port 22.
    3. For **Auth Type**, select the authentication method used to access the site. For FTP and FTPS sites, the only supported option is password authentication. For SFTP sites, you can choose Password or Auth Key authentication.
    4. For **Username**, **Password**, and **Auth Key**, enter the credentials to access the site.
6. Save the file location.

## SSH Keys for External SFTP

You can use an SSH key to authenticate external SFTP connections. Upload each key that you want to use in the Data Management section of Marketing Cloud Engagement Setup.

## Supported Ciphers, Algorithms, and Key Exchanges

Host Key Algorithms:

- rsa-sha2-256
- rsa-sha2-512
- ssh-dss
- ssh-rsa

Ciphers and Encryption Algorithms:

- 3des-cbc
- aes128-cbc
- aes128-ctr
- aes128-gcm@openssh.com
- aes192-cbc
- aes192-ctr
- aes192-gcm@openssh.com
- aes256-cbc
- aes256-ctr
- blowfish-cbc

Key Exchanges:

- diffie-hellman-group-exchange-sha1
- diffie-hellman-group-exchange-sha256
- diffie-hellman-group1-sha1
- diffie-hellman-group14-sha1
- diffie-hellman-group14-sha256
- ecdh-sha2-nistp256
- ecdh-sha2-nistp384

MAC Algorithms:

- hmac-md5
- hmac-sha1
- hmac-sha1-96
- hmac-sha1-etm@openssh.com
- hmac-sha2-256
- hmac-sha2-256-etm@openssh.com
- hmac-sha2-512
- hmac-sha2-512-etm@openssh.com

#### See Also

- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)