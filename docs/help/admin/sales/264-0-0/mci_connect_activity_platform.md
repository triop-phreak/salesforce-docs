---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d1be5565fb10a4e3f10ff5626f894cf056d07a7c4af12ca5ad49482a8023752
title: Connect Google, Microsoft, and Zoom to Momentum Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_connect_activity_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 433cb50dc5917032c2161eb14469fcfcccc7ce67a43a72c01f85bb596bd7b4a0
description: Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connect Google, Microsoft, and Zoom to Momentum Capture

Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.

Before you start, coordinate with the admins for your activity and video providers.

- For Google Workspace, work with your Google admin to configure the settings in [Google Workspace](https://help.salesforce.com/s/articleView?id=sales.mci_setup_google.htm&release=264.0.0&type=5 "Set Google Workspace admin settings so Momentum can capture native recordings and admit Momentum Notetaker. Configure these settings before activating Momentum to set up your teams for success.") required for Momentum data capture. For global authorization, your Google admin also installs the required app for a global authorization connection to Salesforce.
- For Zoom, work with your Zoom admin to [set up Zoom](https://help.salesforce.com/s/articleView?id=sales.mci_setup_zoom.htm&release=264.0.0&type=5 "If you use Zoom, configure the account settings that allow Momentum to record and allow Notetaker to join and record Zoom meetings. You must configure these settings before using Zoom with Momentum.") for Momentum video recording. For global authorization, we recommend that you log in to the Salesforce for Zoom app with a Zoom integration user who’s assigned the Admin role in Zoom, so the connection stays active no matter which Salesforce admin manages it. Work with your Zoom admin to make sure that the integration user is set up correctly and to get the login credentials.
- For Microsoft 365, [Grant Consent to Salesforce Momentum App for Azure](https://help.salesforce.com/s/articleView?id=sales.mci_setup_consent_ms.htm&release=264.0.0&type=5 "Azure admins need to grant consent to the Salesforce Momentum application before users can perform setup operations.").

Momentum Capture supports user and global authorization for Google Workspace, and user authorization for Microsoft 365 connections. Zoom supports user and global authorization with either activity provider. The activity provider and authorization type that you select are used for all Momentum configurations. You can’t change your primary activity provider or the authorization type after you set up Momentum.

With user authorization, each Momentum user authorizes and manages their own connection to an activity provider. A user can’t access Momentum features in Salesforce and can’t sync, capture, or record data until they connect their account.

With global authorization, you authorize and manage the connection between the activity provider and user accounts on behalf of all your Momentum users. Global authorization gives your users fewer setup tasks and gives you more control over the account connections that Momentum needs to capture activity data.

You can’t use the same Google Workspace or Microsoft 365 account in more than one Salesforce org. Use a different Zoom integration user for each org. Connecting a Zoom user to a second org disconnects it from the first.

To turn on Momentum while Einstein Activity Capture is also turned on, connect Salesforce to your Microsoft or Google accounts through user-level authorization.

For details about the supported authorization and product combinations, see [Authentication and Data Flow for Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_authentication_parent.htm&release=264.0.0&type=5 "When you turn on Momentum, Salesforce creates a corresponding Momentum service on the Activity Platform Hyperforce infrastructure. Review how Momentum authenticates to connect to each data provider to understand the flow of data between connected systems.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Momentum doesn’t support automatic recording from Microsoft Teams. If you use Teams and want to record video calls, configure Momentum Notetaker to join calls.

1. From the gear icon, select **Salesforce Go**, and then search for and select **Momentum Capture** on the Salesforce Go Home page.
2. In Complete the Required Steps, find Connect Activity Platforms, and then click **Manage**.
    
    ![To connect to your Google or Microsoft account, click Manage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_activity_platforms_manage_button.png)
3. Select your activity provider (Google or Microsoft 365).
4. Select an authorization type. Microsoft 365 supports only user authorization. If Einstein Activity Capture is turned on in your org, select user authorization.
    - To set up with user authorization, click **User Level** and then **Next**.
    - To set up with global authorization, click **Marketplace App** and then **Install App**. Follow the prompts to log in. Then return to Momentum and click **Next**. ![Global authorization requires that you download and log in to the activity platform through its official partner integration app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_global_auth_google.png)
5. Select your video provider.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_warning.png)
    
    Warning If you select **Don’t Capture Calls** at this step, you turn off all video recording capabilities for Momentum. Momentum doesn’t automatically record video calls, and users can’t manually add Notetaker. If you select this option, Momentum syncs only events and email. You can’t change this selection after you save your configuration.
    
    - If you use Microsoft Teams, click **Next** to skip this step. Later, configure Momentum Notetaker to join and record video calls.
    - (Optional) Select and add Zoom as a video provider. To set up with user authorization, click **User Level** and then **Next**. To set up with global authorization, click **Global Auth**. Review the requirements. Click **Connect Zoom**. Follow the prompts to log in. Then, return to Momentum and click **Next**. You can also skip adding Zoom and add it later, after you save the configuration. ![Global authorization requires that you log in through the official partner integration. For Zoom, you can log in through the app or in a browser.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_global_auth_zoom.png)
6. Review the event sync and email capture settings, and click **Next**.
    
    We recommend using the default event sync and email capture settings when you set up Momentum. Before you customize them, review [Understand the Momentum Event Sync and Email Capture Settings](https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&release=264.0.0&type=5 "By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.").
    
    ![Select how many past events and emails to import into Momentum, and your settings for future data capture.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_event_email_configuration_settings.png)
7. Click **Activate & Sync**.
    
    ![To complete the configuration, click Activate & Sync.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_connect_activity_platform_activate.png)

When you activate Momentum, the Default Configuration is created for you but users aren’t automatically assigned to it. To complete the setup, [add users to a Momentum configuration](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

If you turn Momentum back on in an org that also uses Einstein Activity Capture, you must go through these steps and click **Activate & Sync** to reactivate the Default Configuration. Other configurations stay inactive until you reactivate them in [Manage Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").