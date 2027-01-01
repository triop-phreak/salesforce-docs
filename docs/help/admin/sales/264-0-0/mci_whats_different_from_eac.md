---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84649de5d8465132e1dd563d58a3f1a3d86bf455539fdb992e103514f49b8ad
title: Understand the Differences Between Einstein Activity Capture and Momentum Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_whats_different_from_eac.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e60e81992be4f49c5aff5c956c2f3f379a6692b71cce010ed08d80d76fc7344
description: Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Understand the Differences Between Einstein Activity Capture and Momentum Capture

Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Momentum and Einstein Activity Capture can be turned on and run in the same org only if your activity platform (Google Workspace or Microsoft 365) connects to Salesforce with user authorization. See [Requirements and Considerations for Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_requirements.htm&release=264.0.0&type=5 "Before you set up Momentum, confirm that your org has the required external accounts and Salesforce features, and check whether any incompatible features are turned on. Momentum requires Google Workspace™ or Microsoft 365™, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can be turned on at the same time only if your activity platform connects to Salesforce through user authorization.").

## Einstein Activity Capture Features Not Supported in Momentum

- **Global Authorization**: Momentum supports only user-level authorization when both Momentum and Einstein Activity Capture are turned on. If you set up Einstein Activity Capture with global authorization, reset and turn it off before you set up Momentum. See [Reset and Turn Off Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.mci_eac_usage.htm&release=264.0.0&type=5 "If you set up Einstein Activity Capture with global authorization, reset and turn it off before you turn on Momentum. Momentum and Einstein Activity Capture can run in the same org only when your Google Workspace or Microsoft 365 account connects to Salesforce through user authorization.").
- **Contact Sync**: Momentum doesn’t sync contacts between Salesforce and your users’ Google or Microsoft accounts. To keep contacts current, turn on [automatic contact creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_setup.htm&type=5&language=en_US) and [automatic contact enhancement](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements.htm&type=5&language=en_US) in Momentum.
- **Email Insights**: Momentum doesn’t support [Email Insights](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_enable_email_insights.htm&release=264.0.0&type=5 "Einstein Email Insights give sales reps critical sales context alongside relevant emails, making it easier for them to send the perfect response at the perfect time. If you use Einstein Activity Capture through Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license, Email Insights is on by default when you turn on Einstein Activity Capture. If you have only Standard Einstein Activity Capture users, turn on Einstein Email Insights. In new orgs where Sync Email as Salesforce Activity is turned on by default, Einstein Email Insights is turned off. Turn it on manually.").

## What Salesforce Admins Need to Know Before Setting Up Momentum

- **Video call capture is managed at the org level, not the configuration level.** Like Einstein Activity Capture, event sync and email data capture can be customized for each Momentum configuration. However, you can’t customize video call capture for different configurations. Video call recording is either turned on or turned off for all users in Momentum.
- **Configuration settings control both products.** When you change an Einstein Activity Capture org-level setting, it changes the setting in Momentum. The reverse is also true: Changing a setting in Momentum changes the setting in Einstein Activity Capture. This applies to email addresses and domains listed in your capture exclusions.
- **There’s no API access for user management in Momentum configurations.** [UserEmailCalendarSync](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useremailcalendarsync.html) isn’t available for Momentum.
- **A reset affects both products.** Resetting Momentum resets Einstein Activity Capture, and resetting Einstein Activity Capture resets Momentum.
- **Turning off Momentum doesn’t turn off Einstein Activity Capture.** Momentum configurations become inactive, and Momentum users stop syncing. Einstein Activity Capture configurations and users aren’t affected.
- **Momentum has different terms of service.** Accept the Momentum terms of service to set up. Users must also accept new terms of service before they can capture data or access Momentum features in Salesforce.
- **There’s only one Status & Metrics dashboard.** Momentum doesn’t have its own Status & Metrics dashboard. Use the Status & Metrics dashboard for Einstein Activity Capture to monitor all user account connections.
- **Each user belongs to one configuration across both products.** See [Understand User Assignment Priority with Multiple Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

## What Einstein Activity Capture Users Need to Know Before Using Momentum

- **Data capture pauses until a user reconnects their calendar to Salesforce.** Email capture and event sync stop when you move a user to Momentum. Capture doesn’t resume until they reconnect their accounts.
- **There’s a new location to connect their accounts.** Users reconnect from **Momentum Connected Accounts**, not from **Email and Calendar Accounts**. See [Connect Your Account to Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5 "Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility.").
- **Users must accept new terms of service.** In addition to the terms of service that you accept during setup, users must also accept the Momentum terms of service before Momentum can capture their data or they can access Momentum features.
- **Inbox has narrower access to email.** With Google Workspace, Inbox can’t access the entire mailbox or contacts. With Microsoft 365, Inbox can’t access contacts. Until an Inbox user reconnects their account to Salesforce, the email composer no longer includes their email address and reply detection stops.

## What Historical Data Momentum Imports When Users Reconnect Their Accounts to Salesforce

Momentum imports only 7 days of historical email and event data. It doesn’t import previously captured or recorded video calls.

To avoid a data gap when users connect their accounts to Momentum, ask them to reconnect their accounts within 7 days after you move them from an Einstein Activity Capture to a Momentum configuration. If they wait longer to reconnect, activity from the days that fall outside the 7-day window isn't captured.

For example, if a user reconnects their account 10 days after they’re moved from Einstein Activity Capture to Momentum, 3 days of activity are missing. Everything Einstein Activity Capture previously captured is still in Salesforce and appears on their activity timeline and related records. Momentum doesn't import emails or events that already exist in Salesforce, so the import doesn't create duplicates, and new messages continue in the same email threads. If a user doesn’t connect within 7 days, some email threads can be missing messages.

## How Momentum Handles Email and Events Differently

Momentum and Einstein Activity Capture use different logic to match email messages and events to Salesforce records. When you move users to Momentum, their activity can be related to different records than before. For details about how Momentum matches records, see [How Email, Event, and Video Data Match to Records](https://help.salesforce.com/s/articleView?id=sales.mci_how_data_matches.htm&release=264.0.0&type=5 "Momentum saves email message, calendar event, and video call data as Salesforce records. Two flows run automatically to analyze and associate these records with a relevant user, contact, or lead record and, if available, an account and opportunity record. When an event, email message, or video call record is updated, the matching flows run again. The default matching logic considers record ownership, recent activity, and other factors to connect newly captured data and activity to the existing data.").

  
| Behavior | Einstein Activity Capture | Momentum |
| --- | --- | --- |
| Related records (Name and Related To) | Set during the first sync and not changed afterward. | Reevaluated every time the email or event is updated. |
| Attendee matching | Automatic, standard matching logic; not customizable. | Controlled by a customizable flow. |
| Consent link | Not added. | Added to the meeting. |
| Events for invitees when the organizer doesn’t sync events | Synced only if invitee sync is turned on. | Always synced. |
| Record matching | Automatic, standard matching logic; not customizable. | Controlled by a customizable flow, which executes in the syncing user’s context. |

#### See Also

- [Connect Your Account to Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_setup_your_account.htm&release=264.0.0&type=5 "Momentum is Salesforce’s native AI conversation intelligence tool. It eliminates manual data entry by automatically syncing calendars, capturing emails, and recording calls to translate key signals, such as budget updates or competitor mentions, into recommended actions. Momentum streamlines workflows across the entire revenue team. Sales reps save time on logging details, managers can coach by using actual call transcripts, and leadership gains evidence-based pipeline visibility.")
- [Understand the Momentum Event Sync and Email Capture Settings](https://help.salesforce.com/s/articleView?id=sales.mci_data_capture_settings.htm&release=264.0.0&type=5 "By default, calendar event sync and email message capture are turned on in Momentum. These activities are stored as Salesforce records and associated with a relevant user, contact, or lead record and an account or opportunity record. You can customize and manage event and email capture settings independently in the default and added configurations.")