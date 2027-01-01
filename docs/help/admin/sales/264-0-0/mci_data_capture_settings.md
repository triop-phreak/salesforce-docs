---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abaea9bb243b9b7bcab8402025419b562c2e1da51046cc3b4cd5ee907854af51
title: Understand the Momentum Event Sync and Email Capture Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_data_capture_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a9507535a9449f07d49d3e50ecac58c455d9fc6f72b3875ded358015fccd686
description: By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Understand the Momentum Event Sync and Email Capture Settings

By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.

You can find these settings when you [Connect Google, Microsoft, and Zoom to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5 "Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings."). To review or change these settings for each configuration after you set up Momentum, follow the steps in [Add Users and Manage Momentum Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

When you set up Momentum, select the lookback window to import data that has already occurred (maximum 7 days). The lookback window is set based on the date and time that a user connects their account to Momentum for the first time.

If you set up Momentum with global authorization, all users connect at the same time. You authorize Salesforce to connect through the integration’s marketplace app and the historical data import happens at the same time for everyone.

However, if you set up with user authorization, the data import window can vary, based on when each user logs in for the first time. For example, if User1 connects their account on October 14 at 10 AM, Momentum imports event data from 10 AM on October 7 through 10 AM on October 14, at which point new data starts syncing. If User2 connects their account on October 15, Momentum imports their event data from October 8–15 and starts syncing new data on October 15.

The historical sync setting operates independently for events and emails. Imported historical data populates the activity timeline and throughout Salesforce.

## Event Sync Settings

During setup, select a lookback window to import events that have occurred up to the past 7 days for each user.

The type of events that you sync determines which data users see on the activity timeline and elsewhere throughout Salesforce.

- Sync private events: Sync events users mark as “Private” in their own calendars.
- Sync event series: Sync each instance of a recurring event.
- Delete removed events in Salesforce: Sync deleted events between your Salesforce calendar and external calendar.

![Review and change your event data sync settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_data_capture_settings_events.png)

By default, internal events also sync to Momentum. An internal event is a calendar event in which all invitee email addresses belong to your domain. Unlike other event settings, which you customize for each configuration, the sync internal events setting applies to all Momentum Capture configurations.

![Use the toggle to turn on and off internal event sync for all Momentum configurations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_sync_internal_events.png)

Momentum syncs calendar events between Salesforce and the connected account bidirectionally. Changes made on one calendar are reflected on the other.

Event sync is required for automatic video call recording and transcription. If you turn off event sync, you can’t record video calls or transcripts by default, though a user can manually start a recording.

## Email Capture Settings

During setup, select a lookback window to import emails from up to the past 7 days for each user.

Decide how much email data to capture.

- Full email capture: Capture all header data and the email subject and message body.
- Header only: Capture the sender, recipients, date, and time an email is sent. The email subject and message body aren’t captured.

![Review and change your email data capture settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_data_capture_settings_emails.png)

Capturing only header information offers more privacy, but it isn't compatible with some Einstein Generative AI features. The activity timeline shows only the sender, recipients, date, and time of the message, and email insights and the Agentforce Engagement agent are unavailable.

When you capture email, you can also turn on [automatic contact creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_setup.htm&type=5&language=en_US) and [automatic contact enhancement](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements.htm&type=5&language=en_US). When automatic contact creation is turned on, users get a Contacts Suggestion card added to Seller Home.

#### See Also

- [Set Up Automatic Contact Creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_setup.htm&type=5&language=en_US)
- [Automatic Contact Creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation.htm&type=5&language=en_US)