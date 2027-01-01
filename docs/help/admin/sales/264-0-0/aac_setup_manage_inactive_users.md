---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5cb6cd0b1fe6ca356c4daef0fb72acdd4d77f47c75f89207ed53c6186438cd5
title: Manage Activities Owned by Inactive Einstein Activity Capture Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_setup_manage_inactive_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_setup_manage_inactive_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 322115eff8e41a2b0392960251be9bba5514488335b50931504725e45f20aa48
description: Einstein Activity Capture automatically adds email and events to the activity timeline of related Salesforce records. When an Einstein Activity user becomes an inactive Salesforce user, you can make sure their activities, including private ones, are available to others.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Manage Activities Owned by Inactive Einstein Activity Capture Users

Einstein Activity Capture automatically adds email and events to the activity timeline of related Salesforce records. When an Einstein Activity user becomes an inactive Salesforce user, you can make sure their activities, including private ones, are available to others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172518e132">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172518e132 ">To log in as another user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172518e132 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172518e132 ">To edit group layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172518e132 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To determine who needs access to the inactive user’s activities, check with the inactive user’s manager.
2. If Sync Email as Salesforce Activity is turned on, use the [Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US) or [Mass Transfer Records](https://help.salesforce.com/s/articleView?id=platform.admin_transfer.htm&type=5&language=en_US) to transfer record ownership in bulk. See [Organization-Wide Default Access Settings](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&type=55&language=en_US).
3. If Sync Email as Salesforce Activity isn’t enabled, take action based on your target access level:
    - Select users only:
        
        a) Create a private Chatter group and [enable email and event sharing](https://help.salesforce.com/s/articleView?id=sales.aac_set_up_a_group_for_sharing.htm&release=264.0.0&type=5 "The group’s owner or manager can enable email and event sharing for private and unlisted Chatter groups. Then, Einstein Activity Capture users within the group can share their emails and events with all group members."). Add everyone to the group who needs access to the inactive user’s email and events. If the option to enable email and event sharing isn’t available, [add it to the group layout](https://help.salesforce.com/s/articleView?id=sales.aac_set_default_activity_sharing.htm&release=264.0.0&type=5 "Use activity sharing rules to manage how users see and share captured event data. If Sync Email as Salesforce Activity is turned on, activity sharing rules also control the visibility of captured email data. If captured email isn’t synced as activity data, use Einstein Activity Capture settings to manage data sharing.").
        
        b) Log in as the inactive user and go to their Einstein Activity Capture sharing settings. Change the sharing settings so that email and events are shared with the Chatter group you created.
        
        c) Go to individual activities in the activity timeline. Manually change email and events so that they’re shared with the Chatter group you created.
    - All users:
        
        a) Log in as the inactive user and go to their Einstein Activity Capture sharing settings. Change the sharing settings so that email and events are shared with everyone.
        
        b) Go to individual activities in the activity timeline. Manually change email and events so that they’re shared with everyone.

#### See Also

- [Log In as Another User](https://help.salesforce.com/s/articleView?id=xcloud.logging_in_as_another_user.htm&type=5&language=en_US)
- [Control How Your Captured Emails Are Shared](https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&release=264.0.0&type=5 "Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.")