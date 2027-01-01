---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c32fed5b13bc20f24f58332a47cc7d3e0f417f633a095a95c4ba46b389a58ee
title: Create a Customer User to Access Financial Services Cloud in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_customer_community_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_customer_community_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 172e9e5aa260149aa8d50297a0c73c2057b9a1ecd0668bcaa8849e5e382227dd
description: Create a customer user and assign the required permissions to enable access to Financial Services Cloud in Experience Cloud customer sites.
products:
  - Financial Services
release: "264"
---
# Create a Customer User to Access Financial Services Cloud in Experience Cloud

Create a customer user and assign the required permissions to enable access to Financial Services Cloud in Experience Cloud customer sites.

Before you can create a customer user, the owner of the contact record must have a role assigned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Complete these steps in Salesforce Classic:

1. Assign a role to the owner of the contact record.
    1. From Setup, enter user in Quick Find, then select **Users > Users**.
    2. Next to the owner of the contact record, click **Edit**.
    3. From the General Information section, select a role, such as **CEO**.
    4. Save your changes.
2. Enable the contact and the contact’s related account as external partner users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The contact must have a standard related account.
    
    1. From the contact record page, click the account name in Related Accounts.
    2. Select **Manage External User > Enable User**
    3. From the New User page, in the General Information section, select the following:
        
        User License
        
        - Client Customer Community
        - Client Customer Community Plus
        - Client Customer Community Login
        - Client Customer Community Plus Login
        
        Profile
        
        - Client Customer Community
        - Client Customer Community Plus
        - Client Customer Community Login
        - Client Customer Community Plus Login
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Community user licenses and profiles are used in Experience Cloud sites.
    4. Save your changes.
    5. From the contact record page, select **Manage External User > Enable User**
    6. From the New User page, in the General Information section, select the following:
        
        User License
        
        - Client Customer Community
        - Client Customer Community Plus
        - Client Customer Community Login
        - Client Customer Community Plus Login
        
        Profile
        
        - Client Customer Community
        - Client Customer Community Plus
        - Client Customer Community Login
        - Client Customer Community Plus Login
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Community user licenses and profiles are used in Experience Cloud sites.
    7. Save your changes
3. Assign a permission set:
    1. From the contact’s user page, click **Permission Set Assignments** and then click **Edit Assignments**.
    2. From Available Permission Sets, select **Customer Community Read Only** and then click **Add**.
    3. Save your changes.
        
        If the site is activated, an email is sent to the customer user with site access information.

Next, you can configure Financial Services Cloud Lightning components in your site with Experience Builder.