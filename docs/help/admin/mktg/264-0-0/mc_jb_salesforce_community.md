---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15dcf37770553df19319fdfac4f2d82ce4ad67c9ac415207e3fae2d766e8a18c
title: Salesforce Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_salesforce_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_salesforce_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff74bfb4cf02216fe2ae50c4216ba6dfbc089ef0e5a31c1ff62e45747ceb19b2
description: The Salesforce Experience Cloud entry source in Journey Builder starts activities in a journey when new members are added to your Experience Cloud site. Use the Salesforce Data Event for activities that aren’t related to adding new members.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Salesforce Experience Cloud

The Salesforce Experience Cloud entry source in Journey Builder starts activities in a journey when new members are added to your Experience Cloud site. Use the Salesforce Data Event for activities that aren’t related to adding new members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note New users must be explicitly granted access to create or edit Salesforce events, except users with the Marketing Cloud Engagement Administrator role.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Salesforce entry sources are only editable when no other journey or version uses them. You can't edit the object a Salesforce entry source uses to decide who enters the journey. To choose a different object in a Salesforce entry source, delete and recreate the entry source.

1. Drag **Salesforce Data** onto the canvas.
2. Click **Salesforce Data**.
3. Select **Salesforce Community**.
4. Select a community from your list of connected, active communities and click **Next**.
5. Select fields for use in the journey decision splits and other activities.
6. Click **Next**.
7. Review the entry source definition summary and click **Done**.