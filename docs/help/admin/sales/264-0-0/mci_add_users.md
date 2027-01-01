---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40d95346e3c3033f18fc1bb76020341199d5be26b5655b2c78378f692c9b1dc2
title: Grant Users Access to Momentum Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_add_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_add_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9b0e7fc725857b2cf75934293948dc646af974cdbbb5bf001e83fb14a18c2cd
description: Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Grant Users Access to Momentum Capture

Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum.

To learn what each Momentum permission set grants, see [Momentum Editions, Licenses, and Data Visibility](https://help.salesforce.com/s/articleView?id=sales.mci_permissions.htm&release=264.0.0&type=5 "Editions and licenses determine whether Momentum is available in your Salesforce org. User permissions control which users’ data is synced and captured. Before you set up Momentum, review the requirements, considerations, security, and storage information. After setup, return to this information when adjusting permissions or addressing compliance requirements.").

Assign Momentum permissions to any Einstein Activity Capture users that you move to Momentum. They don’t get access by default.

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Momentum Capture**.
3. In Complete the Required Steps, find Manage User Access, and click **Manage**.
    
    ![Click Manage to assign users Momentum permissions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_add_permissions.png)
4. Click the name of a permission set to see how many are available and to assign or remove users.
    
    Depending on your edition, one or more permission sets are listed.
5. Select the users to add to the permission set, and click **Assign**.
    
    Find all Active Users from the dropdown. The default view is Recently Viewed users. Remember to assign yourself a permission set. You don’t have access to Momentum by default.
    
    ![To add users, click a permission set, select the users from the list, and click Assign. Then click Done.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_add_users.png)
6. Click **Done**.

To continue Momentum Capture setup, [connect to your Google, Microsoft, and Zoom accounts](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5 "Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.") and then [add users to a configuration](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)