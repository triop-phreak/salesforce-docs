---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412b70271c4737b115b255295f3fba9b260304473e0fea6700bed339b4e2b806
title: Add a User in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_setup_customize_add_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_setup_customize_add_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41a8428d75e631cdca55c0d99e60075282de73812714574aa98c211d250676d9
description: When you add users, you can specify their user role and permissions to control which actions they can take and which features they have access to.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add a User in MDP

When you add users, you can specify their user role and permissions to control which actions they can take and which features they have access to.

1. On the right side of the navigation bar, click the dropdown arrow and select **Manage Users**.
2. Click **Add New**.
3. Under **General** Info, enter the following information:
    
    - Enter the user’s email address. The email address is the username when logging in to Salesforce Datorama.
    - Enter the user’s first and last name.
    - For **Status**, select **Enabled** to give the user access to Marketing Cloud Intelligence Data Pipelines. When the status is set to **Disabled**, the user can’t access MDP.
    - **View Original Account Dropdown** - Select this option to enable the Original Account dropdown list. Useful when you want to change the user’s original account.
    - **Original Account** - Displays the account that the user was created in. If you want to change the account, select **View Original Account Dropdown**. The user then receives all the permissions defined for this account, unless the user is assigned to a user group.
    - **Current Account** - The account the user is active in at this moment. If the user switches accounts, the name of the account appears instead.
    - Select the language of the MDP platform.
    - If you want to set the landing page that appears when the user logs in to MDP, select **Manage Home Screen** and select a landing page. If you select **Auto**, the user’s landing page is the first workspace in the list that the user set up for themselves.
4. Under Permissions, enter the following information:
    
    - If you want to assign the user to a user group, select the **User Group** radio button and then select the name of the user group from the dropdown.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
        
        Note When a user is part of a user group, the user is no longer a separate entity. Therefore, the permissions for that user are managed through the user group settings.
    - Select the account and workspaces that the user is permitted to access.
    - Save your settings.