---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afef43dc7e7c1eee539d9bac2cd4b09c8df9025193e9172fd4351698acb2bcb1
title: Edit an Entry Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_edit_an_entry_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_edit_an_entry_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 391501101a5e503817c6563b2107e94699923808174c43457305001bf29913a2
description: After you configure an entry source, you can edit it or review its configuration before activation. After activation, you can review the entry source configuration, but you can’t edit it. To edit an active entry source, pause or stop the Journey and then create a new version.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Edit an Entry Source

After you configure an entry source, you can edit it or review its configuration before activation. After activation, you can review the entry source configuration, but you can’t edit it. To edit an active entry source, pause or stop the Journey and then create a new version.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important Don’t modify a data extension that is used as the entry source in an active journey. When activated, the journey uses a snapshot of the entry source data extension. Fields added after activation aren’t detected by the running journey. If you must add a new field to the entry source data extension, create a new version of the journey to include the updated data extension. For example, you can add a field to allow you to use personalization in messages within the journey.

If a Journey Builder Audience (Email Studio, Automation Studio, or MobileConnect) was created before January 2018, it now appears on the canvas as a data extension entry source. Click the entry source icon in a running journey to view its previous configuration. Its icon matches its previous configuration, so journeys with Email Audiences appear with the same icon, but their label reads **Data Extension**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You can't edit the object a Salesforce entry source uses to decide who enters the journey. To choose a different object in a Salesforce Data, Campaign, or Experience entry source, delete, and recreate the entry source.

1. In a draft journey, hover over the entry source or its schedule.
2. Click the entry source or schedule.
3. To reach the step you want to edit or view, click **Back**.
4. Save the edited entry source and journey, if necessary.