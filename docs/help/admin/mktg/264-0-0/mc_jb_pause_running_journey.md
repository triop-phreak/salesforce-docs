---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c464bdedcf1e413cde43c20dda9d699af3f2a59f2908779a68c5f4e693922d5b
title: Pause and Resume a Multi-Step Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_pause_running_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_pause_running_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61f31279579ec2f9ef756c53e7d75e4d0195a53899ed5afc936ab2d2becb6b81
description: Follow these steps to pause a Multi-Step journey in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Pause and Resume a Multi-Step Journey

Follow these steps to pause a Multi-Step journey in Journey Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Enable the Activate/Stop/Pause/Resume/Send/Schedule permission to the user’s Journey Builder Role to use this feature.

For more details about the permissions granted with user roles in Journey Builder, see [Journey Builder Roles](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_journey_builder_roles.htm&language=en_US) and [Marketing Cloud Engagement Roles](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_marketing_cloud_roles.htm&language=en_US).

1. Navigate to and click the running journey.
2. Click **Pause**.
3. Choose whether to pause the current version of the journey or all running versions.
4. Select whether to extend the duration of any Wait By Duration activities by the amount of time you pause the journey.
5. Select the number of days for the pause.
6. Select the action that occurs when the pause expires.
7. Select whether the journey queues contacts at the entry source for processing after the pause expires.
    
    If you don’t queue the contacts, contacts that enter a paused journey are ignored and not processed. This option is available if you select **Evaluate New Records Only** for the Data Extension entry source. By default, this option doesn’t queue contacts. You can’t change this setting while the journey is paused.