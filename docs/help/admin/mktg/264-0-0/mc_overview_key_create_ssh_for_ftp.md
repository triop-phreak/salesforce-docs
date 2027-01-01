---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dee2bb3c186d4f2f5f2c897be482ba13e5f5c156cd0a48e6931371a613d124a
title: Create an SSH Key to Use with Marketing Cloud Engagement SFTP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_key_create_ssh_for_ftp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_key_create_ssh_for_ftp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ccd81f2e888c824e2b89a6ea0c9265f92c8aad419fee7a2e2987ddbd0af88fd
description: Create an SSH key to use when authenticating your SFTP account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an SSH Key to Use with Marketing Cloud Engagement SFTP

Create an SSH key to use when authenticating your SFTP account.

1. Create an SSH key using a third-party tool, such as ssh-keygen or puttygen, with a minimum strength of 2048 bit (4096 bit is recommended).
2. In Marketing Cloud Engagement, hover over your name and click **Setup**.
3. Select **Data Management** | **Key Management**.
4. Click **Create**.
5. Select the **SSH** key type, and enter the name of your key.
6. Leave the external key field blank. After the first handshake, this field auto-populates with the key from the external provider.
7. Upload the key value.
8. Select **Public Key**.
9. Save your changes.
10. Add SSH authentication to a new or existing SFTP user. See [Manage Marketing Cloud Engagement SFTP Accounts](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_add_ftp_accounts.htm&language=en_US).

#### See Also

- [SSH Keys for SFTP](https://help.salesforce.com/s/articleView?id=mktg.mc_es_sftp_ssh.htm&release=264.0.0&type=5 "You can use an SSH key to use to authenticate SFTP connections. Upload each key that you want to use in the Data Management section of Marketing Cloud Engagement Setup.")