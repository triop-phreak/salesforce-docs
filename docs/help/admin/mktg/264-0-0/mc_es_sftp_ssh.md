---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2139ad0c31c513ae627366400deb9d6f7472eb7802252cf7a400eb521a13fd7
title: SSH Keys for SFTP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_sftp_ssh.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_sftp_ssh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 108b28c9467a937bdf4057c32e5b82fe6a0232619ad23749000a39e390c11d73
description: You can use an SSH key to use to authenticate SFTP connections. Upload each key that you want to use in the Data Management section of Marketing Cloud Engagement Setup.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# SSH Keys for SFTP

You can use an SSH key to use to authenticate SFTP connections. Upload each key that you want to use in the Data Management section of Marketing Cloud Engagement Setup.

## Key Requirements

Use a tool such as ssh-keygen or PuTTYgen to generate an SSH key. The SSH key you generate must follow these standards:

- OpenSSH2 key in PEM standard
- At least 2048-bit strength, with a recommended strength of 4096 bits
- RSA format
- A passphrase is allowed but not required

Marketing Cloud Engagement supports OpenSSH 9.1.

#### See Also

- [Import Activity in Email Studio](https://help.salesforce.com/articleView?id=mktg.mc_es_import_activity.htm&language=en_US)
- [Connect to the SFTP Server](https://help.salesforce.com/s/articleView?id=mktg.mc_es_transfer_files_in_ftp.htm&release=264.0.0&type=5 "Learn how to use a third-party SFTP client to connect to the Marketing Cloud Engagement SFTP server. After you connect, you can download files from the SFTP server and upload files to it.")