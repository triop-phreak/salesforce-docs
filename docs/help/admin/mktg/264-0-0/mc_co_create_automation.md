---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e6307c4a1833e3d78da7e9ce4a386dfbe36dbd7cf785c60d565e32b0014fb87
title: Create an Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_create_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7153edb21c107008f92f95d986353fe8e674411fe66640e143ab6abc5c1fdd1b
description: Create an automation to use in this Marketing Cloud Connect for Marketing Cloud Engagement tutorial for drip campaigns.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Create an Automation

Create an automation to use in this Marketing Cloud Connect for Marketing Cloud Engagement tutorial for drip campaigns.

1. In Engagement, go to Automation Studio.
2. Click **New Automation**.
3. Select **Schedule**.
4. Click **Ok**.
5. Name the Automation.
6. Drag **Salesforce Email Send** activity onto the canvas.
7. Click **Choose**.
8. Select **Day 1 Test**.
9. Click **Done**.
10. Drag **Salesforce Email Send** activity onto the canvas.
11. Click **Choose**.
12. Select **Day 14 Test**.
13. Click **Done.**
14. Drag **Salesforce Email Send** activity onto the canvas.
15. Click **Choose**.
16. Select **Day 27 Test**.
17. Click **Done**.
18. Click **Schedule**.
19. Select a start date and time.
20. Select a frequency for repeating the Automation activity.
21. Click **Save.**
22. Confirm the settings and **Continue**.

To include more emails in the campaign, create a report with the contacts to target. Create the email and Salesforce Email Send Interaction. Pause the automation and edit it with the new activity. Then restart the automation.

The drip campaign is now configured to send.