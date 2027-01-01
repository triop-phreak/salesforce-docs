---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09079127c2528acf466e56a559a1994d95578979bddae21d463d09073525394d
title: OM Plus:­ Assign a User Profile to a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plusassign_a_user_profile_to_a_user_242570.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusassign_a_user_profile_to_a_user_242570.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bafffdd8fd931bb708f7753b417697ac664951217e3702fdf1eea2b674380ed9
description: User profiles help you manage user access to Order Management Plus. For example, a user profile can control read or write access or permission to particular functionality such as the Database SQL Query Runner.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus:­ Assign a User Profile to a User

User profiles help you manage user access to Order Management Plus. For example, a user profile can control read or write access or permission to particular functionality such as the Database SQL Query Runner.

By default, new users are assigned the "Administrators" user profile. Assign a user profile after the user has been synced to OM Plus. For information about enabling access and syncing users to OM Plus, see the OMplus Enabled section in [Preventing New User Accounts from Blocking Order Submission](https://help.salesforce.com/s/articleView?id=ind.comms_t_preventing_new_user_accounts_from_blocking_order_submission_242363.htm&release=264.0.0&type=5 "You can avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

After you assign the user profile, you'll need to clear the security cache to make sure the changes take effect.

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. In the search field, start typing OM Plus Administration, and then click **Vlocity OM Plus Administration** from the list below your text.
3. In the Vlocity OM Plus Administration page, in the Children tab, click **Users and user profiles**.
4. In the Users and user profiles page, click the **Users** tab.
5. In the **Name** column, click the user that you want to assign the profile to.
6. In the Parameters tab, click **Edit**.
7. In the **User Profiles** field, start typing the name of the user profile, and then select it when it appears.
    
    ![The User Profiles field shows the profile "Database SQL". The Last Name field shows the option "Database SQL Query Executor" with a box around it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/select_user_profile.png)
    
    If you want to see all available user profiles, delete the text in the **User Profiles** field. The user profiles appear in the list.
8. Click **Save**.
9. At the top of the page, click **Home**.
    
    ![Home breadcrumb link highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/home_click.png)
10. From the Children tab, in the Name column, click **System Settings**.
11. From the Settings tab, click **Clear Security Cache**.

The security cache is cleared and the user profile is assigned to the user.