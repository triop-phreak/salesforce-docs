---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae003e84cd5f3a5df865407c2a8ac92eb7da1860ad4ddac9ad647c9b947736f9
title: Define Which Data to Capture Through an Einstein Activity Capture Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_setup_create_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ca560e29a2f91b609c8bf7c89872cde916286aabef33f4f76dc05a3a0e2757f
description: Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Define Which Data to Capture Through an Einstein Activity Capture Configuration

Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61109e135">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61109e135 ">To create or edit an Einstein Activity Capture configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61109e135 ">View Setup and Configurations, Customize Application and Modify All
              Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61109e135 ">To view the Einstein Activity Capture setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61109e135 ">
              <p>View Setup and Configurations and Manage Lightning Sync </p>
              <p>and </p>
              <p style="margin-bottom:0;">Customize
                Application OR Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Starting in April 2026, if you have users outside of a configuration, we automatically create a configuration and add those users to it. The timeline for this automatic change is unique to each org. Check your Einstein Activity Capture settings to see if this applies to your org and for a specific date for the change.

1. From Setup, enter Einstein Activity Capture in the Quick Find box, and then select **Settings**.
    
    If it’s your first time setting up Einstein Activity Capture, the setup flow guides you through the steps. If you’re moving from Lightning Sync or you already use Einstein Activity Capture but it’s your first time creating a configuration, click **Add Contact and Event Sync**, and then follow the guided steps.
2. From the Configuration tab, click **New Configuration**.
3. Give the configuration a name and description.
4. Review the email, events, and contact settings, and then click **Next**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)
    
    Tip
    
    - If you sync contacts, we recommend that you [export your contact data on a regular basis](https://help.salesforce.com/s/articleView?id=xcloud.admin_exportdata.htm&type=5&language=en_US).
    - If you sync contacts both ways, you can improve sync performance by setting the contact filter to Contacts Users Own.
    - If you sync events, we recommend that users [prepare events that they don’t want to sync](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_prepare.htm&release=264.0.0&type=5 "If your Salesforce admin configured Einstein Activity Capture to sync events, review our suggestions for making sure it works the way you want.") before you activate the configuration.
5. Review the advanced settings for emails, events, and contacts. Email messages are captured from the connected account and stored in Salesforce. By default, events and contacts sync bi-directionally between the connected account and Salesforce.
6. Add users and profiles to the configuration, and then click **Next**.
    
    To add users to a configuration, make sure that you first [assign users to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_give_access.htm&type=5&language=en_US). If you're migrating from Lightning Sync, you can add users who show \[Lightning Sync\] after their name to an Einstein Activity Capture configuration. To give these users access to Einstein Activity Capture features, you must assign them to Einstein Activity Capture and turn off Lightning Sync.
    
    Up to 500 users or profiles are visible at a time. To add more than 500 users directly or via profile at a time, or to edit user assignments when the configuration has more than 500 users, [use the UserEmailCalendarSync object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_useremailcalendarsync.htm) via the API.
    
    If a user is added to configurations at the user level and at the profile level, the user-level assignment is recognized. You can track the [status of all connected users](https://help.salesforce.com/s/articleView?id=sales.eac_setup_status_and_metrics.htm&type=5&language=en_US) and [get notified when user's connections are in trouble](https://help.salesforce.com/s/articleView?id=sales.aac_setup_admin_notification.htm&type=5&language=en_US).

If your org also uses Momentum, a user can belong to only one configuration across Einstein Activity Capture and Momentum. Assigning a user directly to a configuration takes priority over a profile assignment, and the most recent assignment takes priority across both products. When a user moves to a Momentum configuration, their email and calendar data stops syncing until they reconnect their Microsoft or Google account to Salesforce. See [Add Users and Manage Momentum Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

#### See Also

- [Considerations for Setting Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_limitations.htm&release=264.0.0&type=5 "Before setting up Einstein Activity Capture, review requirements, limitations, and other information about how it works.")
- [Considerations for Disabling Emails, Events, or Contacts in Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_considerations_disable_activity_types.htm&release=264.0.0&type=5 "When you create or edit an Einstein Activity Capture configuration, you can disable emails, events, or contacts. Make sure you understand what happens when you do.")
- [Select Who Can Use Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_select_users.htm&release=264.0.0&type=5 "Selecting who can use Einstein Activity Capture is as simple as assigning a permission set to users. The exact steps that you take depend on which license and edition users have. For questions about access to editions and license, contact your Salesforce account executive.")
- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")