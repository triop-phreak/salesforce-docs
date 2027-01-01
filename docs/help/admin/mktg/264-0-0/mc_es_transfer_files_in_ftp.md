---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f47bcc96ae5310d6e579cdc73d24aee1a158c8914f44b807a5c5e48f5ea7db5d
title: Connect to the SFTP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_transfer_files_in_ftp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_transfer_files_in_ftp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a778338b87879807841872b3ce2df94bda8e3134e331d9ffe1223819aa00cb18
description: Learn how to use a third-party SFTP client to connect to the Marketing Cloud Engagement SFTP server. After you connect, you can download files from the SFTP server and upload files to it.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Connect to the SFTP Server

Learn how to use a third-party SFTP client to connect to the Marketing Cloud Engagement SFTP server. After you connect, you can download files from the SFTP server and upload files to it.

Download and install an SFTP client. There are numerous SFTP clients available for every operating system. If you aren’t sure which client to use, contact your IT organization. This information assumes that you use a graphical file transfer client, as opposed to a command-line-based client.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter ftp, and then select **FTP Accounts**.
2. Click the copy button (![Copy icon (two pieces of paper, one stacked on top of the other)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mc_overview_sftp_copy_icon.png)) to copy the server URL.
3. In your client, open a new SFTP connection. For the URL, enter the server URL that you copied from Marketing Cloud Engagement. For the port, enter 22.
4. Enter the username and password for your SFTP account. If your account is configured to use an SSH key for authentication, select your key.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Your SFTP login credentials aren’t the same as the credentials that you use to log in to Marketing Cloud Engagement.
5. Connect to the server.

After you connect, begin transferring files to or from the server. The SFTP server has three directories:

- **Import**: Upload files to this directory to make them available for import jobs.
- **Export**: Download subscriber exports from this directory.
- **Reports**: Download report data from this directory.

**Supported SSH Algorithms**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

Only the ssh-rsa host key algorithm is supported.

The SFTP service supports these SSH algorithms.

Ciphers:

- aes128-cbc (legacy)
- aes128-ctr
- aes256-cbc (legacy)
- aes256-ctr

MAC Algorithms:

- hmac-sha1
- hmac-sha2-256
- hmac-sha2-512

Key Exchanges:

- diffie-hellman-group-exchange-sha256
- diffie-hellman-group14-sha1
- diffie-hellman-group14-sha256
- diffie-hellman-group16-sha512