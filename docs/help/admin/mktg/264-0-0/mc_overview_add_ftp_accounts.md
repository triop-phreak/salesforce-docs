---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b26045868f557945d9199b6f04eb78891e260c39b4ef2e0b52c906e322538e75
title: Create SFTP User Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_add_ftp_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_add_ftp_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbad84f32a18cae067f60de2d781a6884e1b0b84691e4805d90b13712ab001ca
description: Create user accounts for SFTP users in Marketing Cloud Engagement. You can have up to 10 active SFTP user accounts per member ID (MID).
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create SFTP User Accounts

Create user accounts for SFTP users in Marketing Cloud Engagement. You can have up to 10 active SFTP user accounts per member ID (MID).

To use an SSH key to authenticate a user, first create a key in Key Management.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter ftp, and then select **FTP Accounts**.
2. Click **Create User**.
3. Enter the email address and password for the new user.
4. On the Authentication Options window, choose the authentication method to use for the user.
5. On the Permissions window, choose the permissions to apply to each directory. Each directory inherits the permissions of its subdirectories.
6. To allow SFTP connections only from a specific IP address, enter the address in the Allowlist IPs field, and then click **Add**. Repeat this step for each IP address that you want to allow. If you don't enter any addresses, SFTP connections can be opened from any IP address.
7. On the Folders window, select a home directory for the user. The user is allowed to access only the selected directory and its subdirectories.
8. Save your changes.