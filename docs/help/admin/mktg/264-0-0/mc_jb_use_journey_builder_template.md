---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fd144e7c179c4a2dc297379bd70d7cd5351e5647cf0addef2acf4ee34c2656e
title: Create a Journey from a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_use_journey_builder_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_journey_builder_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed76e111b338406ac8b3523f7e2372dbe416d32fd0d82e46a44d46bcb6aff3eb
description: To create a journey using a journey template, select a template from the Marketing Cloud Engagement home page or in Journey Builder. Alternately, select a template from the template gallery, which includes both Salesforce and shared templates. Users with the Journey Builder Create/Edit permission in the business unit where the template was created can edit and delete shared templates.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Journey from a Template

To create a journey using a journey template, select a template from the Marketing Cloud Engagement home page or in Journey Builder. Alternately, select a template from the template gallery, which includes both Salesforce and shared templates. Users with the Journey Builder Create/Edit permission in the business unit where the template was created can edit and delete shared templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Configure the schedule each time you create a journey from a shared template.

1. Select a template
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip Access journey templates from the Engagement home page or the Journey Builder Templates gallery.
2. Click **Get Started**.
3. To configure the journey settings, click ![the Journey Settings button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_settings_icon_w_arrow.png).
4. To set a goal, click ![the Goal button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_goal_icon.png).
5. To set an exit criteria, click ![the Exit Criteria button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_Exit_Criteria_icon_updated.png).
6. Configure the entry source.
    
    When you access a shared template, the entry source isn’t configured, but it matches the entry source type used in the template. You can copy the data extension in a template to use it as the entry source or you can choose a different data extension. When you choose to copy the data extension, you must rename it. If a data extension is deleted after it's included in a template, template users must choose a different data extension.
7. If applicable, configure each canvas activity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note In a shared template, random split, decision split, and wait activities maintain the configuration that the template’s creator set. However, you must reconfigure any other activities for the new journey. Decision splits in a journey created from a template that originated in a different business unit maintain only the number of paths and path names. Decision splits in a journey created from a template in the same business unit that contains only Contact Data attributes maintain an identical configuration.
8. Click **Save**.
9. Click **Validate**.
10. Click **Test**.
11. Click **Activate**.