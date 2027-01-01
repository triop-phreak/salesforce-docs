---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02c0463b6f29d23c17fbf6313cbab088d9143ba1098e52902489e4150a3bf4af
title: Swap Master Admin Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_swap_master_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_swap_master_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19e5d94878deb30596085399d852c1132cddf4b76008bfc824b8d519c67f9173
description: Sometimes the current Master Admin transfers the Master Admin role to another Administrator on the system.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Swap Master Admin Accounts

Sometimes the current Master Admin transfers the Master Admin role to another Administrator on the system.

1. Go to Account Settings | Users
2. Highlight the Master Admin user and click the three dots at the end of the row.
3. Click Replace Master Admin.
4. Select the Admin or Security Admin to transfer your Master Admin rights to, and click Send Verification Code.
5. Enter the verification code sent to your email and click Replace Master Admin. The verification code is valid for 10 minutes.
    
    The Master Admin handover process is now complete.

After the transfer is complete, you’re no longer the Master Admin. You aren’t a member of any Business Unit, which means you lose access to all services in the account.

To regain access, contact the new Master Admin or a Business Unit Admin.