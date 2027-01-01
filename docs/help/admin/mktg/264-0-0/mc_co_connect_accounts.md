---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 021f931816f3c07db8b8801f4553106094238c211a1bff5268c16db12c783b3d
title: Use Marketing Cloud Connect to Connect Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_connect_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_connect_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e66ae3ec75449f723c1470e0635ed44a59218b7b5dee4cd4fd6d78049ec9fcdc
description: Connect your Marketing Cloud Engagement account to the corresponding Sales or Service Cloud org at the account level to continue Marketing Cloud Connect setup.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Use Marketing Cloud Connect to Connect Accounts

Connect your Marketing Cloud Engagement account to the corresponding Sales or Service Cloud org at the account level to continue Marketing Cloud Connect setup.

Complete the remaining authentication setup steps during the Configure CRM process to ensure that Connected App Authentication is set up properly.

1. Log in to the Sales or Service Cloud org that you’re connecting to Engagement using the Salesforce system user account.
    
    During this process, the system connects to any active Salesforce session. To prevent an incorrect connection, log out of any active Sales or Service Cloud sessions other than the Salesforce system user session used for this process. Closing the tab doesn’t end an active session.
2. In a separate tab, log in to Engagement.
3. Navigate to **Email Studio**.
4. Click **Admin**.
5. Click **Salesforce Integration**.
6. Click **Edit**.
7. Select **Scope by User** if applicable for your data access configuration.
8. If prompted, click **Upgrade to Connected App**.
9. Click **Connect Account**.
10. If you aren’t logged in to the Sales or Service Cloud as your Salesforce system user in another tab, you’re prompted to log in. Click **OK** and log in as the system user.
    
    If you’re using a company-specific login URL, such as https://mycompany.my.salesforce.com, select **Use Custom Domain** and enter the domain address before entering the Salesforce system user credentials.
11. Click **Allow** to grant access for the Salesforce system user to access the Marketing Cloud account.

![Configure Marketing Cloud - Step 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---2-1-configure-mc.png)

#### See Also

- [Account Configuration for User Data Access](https://help.salesforce.com/s/articleView?id=mktg.mc_co_account_configuration_for_user_data_access.htm&release=264.0.0&type=5 "Marketing Cloud Engagement administrator and Sales or Service Cloud administrator review these options for configuring Marketing Cloud Connect data. Choose to set the account as scope by user or non-scope by user.")