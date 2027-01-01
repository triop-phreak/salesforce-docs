---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62e483861467ea08baa251da30c522d4f90f9b002766ec30e2ea1a57d57646ad
title: Set Up and Manage Momentum Capture for Your Team
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23fd254d9ae9c80fb48972cc2b920fd5f40194a9a69cf354b4257518faeafdcb
description: Before you set up Momentum, review requirements and considerations. Make sure that you understand which other Salesforce products are compatible with Momentum and which ones aren’t. Complete the prerequisites that apply to your org. Then, turn on Momentum, assign users permissions, connect to your activity data platforms, and add users to a Momentum configuration. After setup, you can add a video recording fallback method, add filters to exclude specific emails, events, and videos from capture, and add configurations to customize event and email capture settings for different sets of users.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up and Manage Momentum Capture for Your Team

Before you set up Momentum, review requirements and considerations. Make sure that you understand which other Salesforce products are compatible with Momentum and which ones aren’t. Complete the prerequisites that apply to your org. Then, turn on Momentum, assign users permissions, connect to your activity data platforms, and add users to a Momentum configuration. After setup, you can add a video recording fallback method, add filters to exclude specific emails, events, and videos from capture, and add configurations to customize event and email capture settings for different sets of users.

After you complete the required setup and activate Momentum, historical event and email data starts appearing in your org within minutes. However, the process can take up to several hours to complete.

When you’re ready, turn on features built on Momentum Capture, including Forecasting, Executive Briefs, Call Coaching, and Prospecting.

Communicate with your users. Make sure that they understand what setup is required to grant access to Momentum and consent for video recordings. Share with them how to access and use Momentum features, such as video recording, and how event, video call, and email data appear in Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128443e45">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128443e45 ">To access Momentum:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128443e45 ">
            <p>Enable Conversation Capture and Intelligence </p>
            <p>OR </p>
            <p style="margin-bottom:0;">Enable Premium Conversation Capture and Intelligence </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128443e45 ">To edit Salesforce Go:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128443e45 ">
            <p>Modify All Data </p>
            <p>OR </p>
            <p style="margin-bottom:0;">Customize Application </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Prepare Your Google, Microsoft, and Zoom Accounts for Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_setup_providers_parent.htm&release=264.0.0&type=5)**  
    Before you turn on Momentum, configure the settings in your Google Workspace, Microsoft Azure, or Zoom admin console that allow Momentum Capture record video calls and admit Momentum Notetaker into meetings. Complete only the tasks for the providers that your org uses.
- **[Turn On Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_turn_on.htm&release=264.0.0&type=5)**  
    Review the account requirements and complete the prerequisites that apply to your org, then turn on Momentum Capture.
- **[Grant Users Access to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_add_users.htm&release=264.0.0&type=5)**  
    Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum.
- **[Connect Google, Microsoft, and Zoom to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5)**  
    Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.
- **[Add Users and Manage Momentum Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5)**  
    Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.
- **[Understand the Momentum Event Sync and Email Capture Settings](https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&release=264.0.0&type=5)**  
    By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.
- **[Exclude Emails, Events, and Video Calls from Capture](https://help.salesforce.com/s/articleView?id=sales.mci_exclude_data.htm&release=264.0.0&type=5)**  
    Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.
- **[Customize Video Call Recording Options](https://help.salesforce.com/s/articleView?id=sales.mci_video_recording.htm&release=264.0.0&type=5)**  
    By default, Momentum uses your connected account’s video platform and Momentum Notetaker. Momentum Notetaker is available as a backup to record and transcribe meetings. Create a custom consent message that attendees see when they join a recorded meeting, and customize Notetaker's appearance. These settings apply to all Momentum configurations.
- **[Monitor Momentum User Connectivity](https://help.salesforce.com/s/articleView?id=sales.mci_monitor.htm&release=264.0.0&type=5)**  
    Monitor the user connections from their connected activity provider accounts to Momentum.
- **[Set Momentum Tab Visibility to Default On for Profiles](https://help.salesforce.com/s/articleView?id=sales.mci_tab_visibility.htm&release=264.0.0&type=5)**  
    If the Momentum tab visibility is not set to Default On for some profiles, make sure it's set from the Profiles page in Setup.
- **[Delete Settings and Turn Off Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_reset.htm&release=264.0.0&type=5)**  
    To change the email and calendar account connected to Momentum, delete the settings and turn off Momentum. This option deletes all of your configurations, disconnects Zoom, stops event and email sync, and turns off Momentum. However, Einstein Generative AI remains on, and users retain their Momentum permission set assignments. You can’t undo this action.