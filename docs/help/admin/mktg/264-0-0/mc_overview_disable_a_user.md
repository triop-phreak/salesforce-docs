---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dcfc30c47191b68950e0a66eee2b398ca7ceaafdc23df464342ad8e1553c56c
title: Disable a Marketing Cloud Engagement User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_disable_a_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_disable_a_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d5d83ebc2fafe04bdeba39144306bffb0c4527f824e380ada0238ae52a6696a
description: Disable users from accessing your Engagement account through the settings page in the Users workspace.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Disable a Marketing Cloud Engagement User

Disable users from accessing your Engagement account through the settings page in the Users workspace.

The user security record remains in your account for later re-enablement as necessary. Disablement doesn’t prevent automations or sends created by the user from functioning.

1. In the app switcher, hover over your name and click **Setup**.
2. Click **Users** and select **Users**.
3. Click the username.
    
    If the user appears disabled in the workspace, click the username to open the User Properties for this user.
4. Click **Edit**.
5. Deselect **Enabled**.
6. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The user can’t log in until you re-enable the user record.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)
    
    Important Reports scheduled by disabled users no longer run and aren’t visible in the UI.

To reinstate a disabled user, follow these steps again and select **Enabled**.