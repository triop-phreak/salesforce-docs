---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4551e4d3101fa8eae656aa646647a576a9db6adde92a62400ca49cd19b6cd64
title: Copy a Marketing Cloud Engagement Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_copy_a_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_copy_a_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61065b94e8b20647204d85ed6f2f2c510baddfd9b95cb1da2b85de8b7446912e
description: Use the Journey Builder copy feature to duplicate a journey. A copy is created in draft mode and doesn’t include statistics from the original journey version, but it does include the original entry source, goal, and activity flow.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Copy a Marketing Cloud Engagement Journey

Use the Journey Builder copy feature to duplicate a journey. A copy is created in draft mode and doesn’t include statistics from the original journey version, but it does include the original entry source, goal, and activity flow.

You can’t copy a journey from another business unit. Copying a journey creates an entry source for the copied journey. This action breaks existing relationships in journey activities with Journey Data. If you reference Journey Data in activities for your copied journey, those activities appear unconfigured on the canvas. Open each activity that references Journey Data and reselect the appropriate attributes from Journey Data, then save your changes.

Salesforce entry sources in copied journeys are only editable if no other journey or version uses them. To choose a different object, delete and recreate the entry source.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important If the journey includes an automated schedule, create a draft, remove the schedule, and save the journey before you make a copy. Also, if the journey includes a Path Optimizer activity where a winner is selected, only that winning path is copied.

1. Open the journey, and click ![the settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_settings_icon_w_arrow.png).
2. Click **Copy Journey**.
3. Enter a name and description.
4. Click **Copy**.