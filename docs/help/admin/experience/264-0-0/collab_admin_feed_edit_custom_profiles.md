---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e11b77e47e777b0a878bb1eb1d27020409d6e2221d63a28d076c49301fb65e
title: Enable Edit Feed Post in User Profiles or Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_feed_edit_custom_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_edit_custom_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0d4a9990aa87b97af7cf74884e643a54d142854f355eddc6ccc215946b72e3
description: By default, feed post editing is disabled on all custom profiles. To make the feature available to your users, you can either modify your user profiles or assign the permissions to users via a permission set.
products:
  - Experiences
release: "264"
---
# Enable Edit Feed Post in User Profiles or Permission Sets

By default, feed post editing is disabled on all custom profiles. To make the feature available to your users, you can either modify your user profiles or assign the permissions to users via a permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19928e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19928e36 ">To create custom profiles</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19928e36 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19928e36 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19928e36 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Here’s how you enable the permissions in a permission set.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click an existing custom permission set or create one.
3. Click **System Permissions**, then click **Edit**.
4. Select the edit feed post permissions that you want to enable.
    
    - Edit My Own Posts—Let susers edit their own posts and comments.
    - Edit Posts on Records I Own—Lets users edit posts and comments on records they own. This setting applies to all posts and comments on a record, both by the author and made by other users.
    - Can Approve Feed Post and Comment—Lets users edit and delete the posts and comments of any person in the Chatter feeds that they have access to.
5. Click **Save**.
6. Assign the permission set to the users who need the permissions.