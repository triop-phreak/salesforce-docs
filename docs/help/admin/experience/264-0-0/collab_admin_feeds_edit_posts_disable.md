---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8a2238cbacc2f40fcb87da38ecd0a10a0f2e17f2507cc87fbd3678df540aa77
title: Disable Edit Feed Post for All Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_feeds_edit_posts_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_feeds_edit_posts_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db60300b9239bd35a4a12af4504f00b079ee41e4a36b874f96ce6dc2c0e875b
description: You can disable feed post in Chatter settings.
products:
  - Experiences
release: "264"
---
# Disable Edit Feed Post for All Users

You can disable feed post in Chatter settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57808e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57808e36 ">To enable or disable features in Chatter Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57808e36 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Chatter Settings in the Quick Find box, then select **Chatter Settings**.
2. Click **Edit**.
3. In the Post and Comment Modification section, deselect the checkbox on Allow users to edit posts and comments.
    
    ![Post and comment modification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_edit_post_settings.png)
4. Click **Save**.
5. If you have assigned the “Can Approve Feed Post and Comment” permission, disable that on the relevant permission sets.
    
    “Can Approve Feed Post and Comment” lets assigned users edit and delete any post or comment in any Chatter feed those users have access to. This permission is available under **Setup** | **Permission Sets** | **Select a permission set** | **System Permissions**.

The feed post editing feature is disabled for your entire organization (or, for step 5, for all users assigned the edited permission set). Users can no longer edit posts and comments.