---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 211c3f3cc859b25f7998d49a1f7ace3392f42d2fa5de0b055d9b9ec04a9c2588
title: Campaign Member Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_campaign_member_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_campaign_member_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c9a1f52e4b20d600bc37e3c7934f99b797f49d1f3291d92a314c4ac4c8dd8f
description: "Campaign member integration provides insight into customer engagement behavior with a single view of a contact or lead, called a subscriber in Marketing Cloud Engagement. View historical results of a campaign for all email interactions and members, including: date sent, bounce, date bounced, date opened, date unsubscribed, link name, and last clicked. Customize Marketing Cloud Connect to define and track events with campaign member status using the Activity or Status field. Plan how values are mapped to statuses and ensure that they’re available for all campaigns before configuring."
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Campaign Member Integration

Campaign member integration provides insight into customer engagement behavior with a single view of a contact or lead, called a subscriber in Marketing Cloud Engagement. View historical results of a campaign for all email interactions and members, including: date sent, bounce, date bounced, date opened, date unsubscribed, link name, and last clicked. Customize Marketing Cloud Connect to define and track events with campaign member status using the Activity or Status field. Plan how values are mapped to statuses and ensure that they’re available for all campaigns before configuring.

Campaigns are linked to Marketing Cloud Connect Email Sends when an email is sent to a list of campaign members within CRM. When an email is sent to Salesforce Data Extensions from Engagement, links to campaigns aren’t created.

Contacts, leads, and person accounts are supported for campaign member integration. When a person account is added to a campaign, a campaign member record is created. The status of a person account within a campaign is updated on the campaign member record.

1. **[Campaign Member Status Hierarchy](https://help.salesforce.com/s/articleView?id=mktg.mc_co_campaign_member_status_hierarchy.htm&release=264.0.0&type=5)**  
    Understand the campaign member status hierarchy for processing rules and how mapped values are updated through Marketing Cloud Connect for Marketing Cloud Engagement.
2. **[Update Campaign Member Page Layout](https://help.salesforce.com/s/articleView?id=mktg.mc_co_update_campaign_member_page_layout.htm&release=264.0.0&type=5)**  
    Through Marketing Cloud Connect for Marketing Cloud Engagement, modify the campaign member page layout to include the Status or Activity field and the activity history.
3. **[Configure a Campaign Member Picklist](https://help.salesforce.com/s/articleView?id=mktg.mc_co_configure_campaign_member_picklist.htm&release=264.0.0&type=5)**  
    Through Marketing Cloud Connect for Marketing Cloud Engagement, define tracking events by customizing the campaign member picklist values for the Activity or Status field.
4. **[Configure Campaign Member Tracking](https://help.salesforce.com/s/articleView?id=mktg.mc_co_configure_campaign_member_tracking.htm&release=264.0.0&type=5)**  
    Edit the Marketing Cloud Connect for Marketing Cloud Engagement configuration to enable campaign member tracking and map the status fields.
5. **[View Campaign Member Tracking](https://help.salesforce.com/s/articleView?id=mktg.mc_co_view_campaign_member_tracking.htm&release=264.0.0&type=5)**  
    Through Marketing Cloud Connect for Marketing Cloud Engagement, track the status of all campaign members from the campaign record in Sales or Service Cloud.