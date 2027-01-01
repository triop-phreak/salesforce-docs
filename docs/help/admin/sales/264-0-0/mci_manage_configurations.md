---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f36e68d21172c7e521ad392c3c057624350257346239e1d953d4c75582caab
title: Add Users and Manage Momentum Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_manage_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbf3586c95c797514cd47e307a9e900bcd41defd63085bfeecc68d3fb362f392
description: Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Users and Manage Momentum Configurations

Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.

When you add a configuration, you don’t select or reconnect to your activity provider or video call platforms. Those selections that you make during Momentum setup apply to all configurations.

If you’re adding a user to an existing configuration, first assign them a permission set. Assign Momentum permissions to any Einstein Activity Capture users that you move to Momentum. They don’t get access by default. See [Grant Users Access to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_add_users.htm&release=264.0.0&type=5 "Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum.").

1. From the gear icon, select **Salesforce Go**.
2. On the Salesforce Go Home page, search for and select **Momentum Capture**.
3. In Complete the Required Steps, under Manage Configurations, click **Manage**.
    - To create a configuration, click **Add a Configuration**.
    - To add users to a configuration, click the name of that configuration. The Default Configuration is the one created for you during the initial setup. You can activate or deactivate the Default Configuration, but you can’t delete it.![Click the name of the configuration in the table to open and edit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_default_configuration_edit.png)
4. (Optional) Edit the name, description, or event and email capture settings. Click **Next**.
5. Add users or profiles to the configuration.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_warning.png)
    
    Warning Users can be in only one data capture configuration. Before you move users between Momentum and Einstein Activity Capture, make sure that you understand how user configuration assignment works. See [Understand User Assignment Priority with Multiple Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "A user can belong to only one configuration within or across Momentum and Einstein Activity Capture. Assigning a user directly to a configuration takes priority over a profile assignment. The most recent assignment takes priority over a previous assignment in Momentum and across products. Agentforce Engagement agents can’t be assigned to a Momentum configuration.").
    
    ![Use the dropdown to find users or profiles to assign.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_assign_users_configurations.png)
6. Save your changes.

When you’re done with the required setup, [exclude emails, events, and video calls from data capture](https://help.salesforce.com/s/articleView?id=sales.mci_exclude_data.htm&release=264.0.0&type=5 "Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.") and [customize video call recording options](https://help.salesforce.com/s/articleView?id=sales.mci_video_recording.htm&release=264.0.0&type=5 "By default, Momentum uses your connected account’s video platform and Momentum Notetaker. Momentum Notetaker is available as a backup to record and transcribe meetings. Create a custom consent message that attendees see when they join a recorded meeting, and customize Notetaker's appearance. These settings apply to all Momentum configurations.").

After you complete the full setup process, all Momentum users must accept the terms of service before they can capture data or access Momentum features. If you set up the connection to any account with user-level authorization, users also must [connect their own accounts, including their calendar or Zoom](https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5 "Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility."). Communicate with your users and make sure that they understand their setup requirements.

When you turn off Momentum in an org that also uses Einstein Activity Capture, all Momentum configurations become inactive. After you turn Momentum back on, reactivate any configurations other than the Default Configuration. To reactivate the Default Configuration, see [Connect Google, Microsoft, and Zoom to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5 "Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.").

## Understand User Assignment Priority with Multiple Configurations

A user can belong to only one configuration within or across Momentum and Einstein Activity Capture. Assigning a user directly to a configuration takes priority over a profile assignment. The most recent assignment takes priority over a previous assignment in Momentum and across products. Agentforce Engagement agents can’t be assigned to a Momentum configuration.

If you reassign a user from one configuration to another, the user is removed from their previous configuration and belongs to the most recently assigned configuration. For example, if you assign User1 to Config1 and then later assign User1 to Config2, User1 is automatically removed from Config1. They belong to Config2, the most recent assignment. This is true if the user is reassigned between two Momentum configurations or one Momentum and one Einstein Activity Capture configuration.

If a user is assigned to a configuration and their profile is assigned to a different configuration, the user belongs to the configuration that they’re directly assigned to. For example, User1 belongs to Profile1. User1 is assigned directly to Config1. Later, Profile1 is assigned to Config2. User1 remains assigned to Config1. This is also true within two Momentum configurations and across Momentum and Einstein Activity Capture.

An Agentforce Engagement agent can’t be added to a Momentum configuration. When assigning access to configurations, Agentforce Engagement agents in your org don’t appear in your list of users. If you attempt to assign a profile to a Momentum configuration that includes an Agentforce Engagement agent, the process can’t be completed. Remove all Agentforce Engagement agents from a profile before you assign it to a Momentum configuration.

#### See Also

- [Grant Users Access to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_add_users.htm&release=264.0.0&type=5 "Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum.")
- [Understand the Momentum Event Sync and Email Capture Settings](https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&release=264.0.0&type=5 "By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.")