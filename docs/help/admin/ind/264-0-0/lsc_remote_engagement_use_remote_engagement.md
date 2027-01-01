---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6adf59345812e52843575fa568537e987abaa886dc56992c249faaf7105aa5cd
title: Host Virtual Meetings with Your Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_use_remote_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_use_remote_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c3376813e295710f7acc762eb4ea7beb937051908449f44293aa1ca74d4df6
description: Run professional and efficient remote engagement sessions by managing participants and sharing your screen for interactive presentations. Schedule remote visits from the calendar with unique room IDs, passcodes, and meeting links. Send invitation emails to provide secure and easy access for all participants.
products:
  - Life Sciences
release: "264"
---
# Host Virtual Meetings with Your Customers

Run professional and efficient remote engagement sessions by managing participants and sharing your screen for interactive presentations. Schedule remote visits from the calendar with unique room IDs, passcodes, and meeting links. Send invitation emails to provide secure and easy access for all participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Schedule Remote Visits

Just like an in-person visit, you can schedule remote visits from the calendar. Specify important details such as the account, the planned start and end times, and the channel. The channel that you select determines the video conferencing provider for the remote session: Twilio or Microsoft Teams.

For secure access, each remote visit gets a unique room ID, passcode, and remote session URL that you can access from the Visit Engagement page. Scheduling a remote engagement session sends an invitation email to each attendee with the meeting date, time, and a link to join the meeting in Life Sciences Customer Engagement or Microsoft Teams.

## Start Remote Visits

To start a planned session, on the Visit Engagement page in Life Sciences Customer Engagement, select **Start Remote Engagement**. In the mobile app, you can also start an ad hoc session directly from an account page by using the **Start Remote Session** quick action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can start ad hoc sessions only in the mobile app when your org uses Twilio as a service provider for remote engagement sessions.

- **[Conduct Remote Visits with Twilio](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_conduct_twilio.htm&release=264.0.0&type=5)**  
    With Twilio as the service provider, you schedule and conduct remote sessions directly in Life Sciences Customer Engagement.
- **[Conduct Remote Visits with Microsoft Teams](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_conduct_microsoft_teams.htm&release=264.0.0&type=5)**  
    With Microsoft Teams as the service provider, you schedule remote visits in Life Sciences Customer Engagement and conduct sessions in the Microsoft Teams mobile app.

#### See Also

- [Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement.htm&release=264.0.0&type=5 "Remote engagement facilitates virtual meetings by providing tools to start and manage remote visits with healthcare professionals (HCPS) and healthcare organizations (HCOs). When users schedule remote visits, healthcare professionals receive invitations with the necessary details such as the meeting link and passcode. During the meeting, users can manage participants, share screens, and capture signatures, streamlining virtual interactions and eliminating the need for in-person visits.")