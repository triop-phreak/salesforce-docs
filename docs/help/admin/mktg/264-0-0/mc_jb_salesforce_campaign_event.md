---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb876b89dc6ba70f74cea1a2012f422c7ec3b2de17043a306653c3a786df90ca
title: Create a Salesforce Campaign Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_salesforce_campaign_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_campaign_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bb8503e46441c51f61a140166c21066cafa005587b02de139c55c71685f0f35
description: The Salesforce Campaign event in Journey Builder adds contacts to a Marketing Cloud Engagement journey when they’re added to a Sales Cloud campaign. You can also use this event to send Salesforce object data into the data extension created upon entry.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Salesforce Campaign Event

The Salesforce Campaign event in Journey Builder adds contacts to a Marketing Cloud Engagement journey when they’re added to a Sales Cloud campaign. You can also use this event to send Salesforce object data into the data extension created upon entry.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note New users must be explicitly granted access to create or edit Salesforce events, except users with the Marketing Cloud Engagement Administrator role.

The Salesforce Campaign event adds contacts to a journey when they’re added to a Sales Cloud campaign.

1. Drag **Salesforce Data** onto the canvas.
2. Click **Salesforce Data**.
3. Select **Salesforce Campaign Event**.
4. Select one or more campaigns whose members are added to the journey when they’re added to the campaign.
5. Select whether the Contact or Lead record enters when campaign members enter the journey.
6. On the next page, select **Salesforce object data** to include in the journey for use in decision splits, and other activities.
7. To select an object field, click it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If no contact record exists in Engagement for a person entering this journey, Journey Builder creates one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Salesforce Campaign events aren’t editable.