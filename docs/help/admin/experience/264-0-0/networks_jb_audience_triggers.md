---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a77bd27d8e585b4daa5f2eb8cad827ba01f1f96a2e20de55462e04618daab0
title: Triggering Journeys Based on Audiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_jb_audience_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_jb_audience_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86b05337e8a1ae519752b7ad09c97aca5c652adb1a71c8260548d34fd5c1910a
description: You can select a set of users—an audience—and put them into a journey. Your audience can be specific and include, say, a user who purchased a certain product and posted within the last 30 days.
products:
  - Experiences
release: "264"
---
# Triggering Journeys Based on Audiences

You can select a set of users—an audience—and put them into a journey. Your audience can be specific and include, say, a user who purchased a certain product and posted within the last 30 days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

To define the audience, you select the users using either SQL in Automation Studio or Audience Builder. Make sure that Marketing Cloud Engagement can access the data tables. In core Salesforce, the tables must be replicated and synced as a Synchronized Data Source in Contact Builder. This process is assisted by the Marketing Cloud Connect package, but it’s not automatic. You must choose which tables you want to sync and the object must be replicable.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note After object data is synced into Marketing Cloud Engagement, you can use the data to make decisions at junction points in a journey. Such junctions are known as decision splits.

#### See Also

- [Sync an Object to the Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=experience.networks_jb_sync_object.htm&release=264.0.0&type=5 "To create an audience-based journey, sync object data to Marketing Cloud Engagement.")
- [Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio.htm&type=5&language=en_US)
- [Audience Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ab_audience_builder.htm&type=5&language=en_US)
- [Configure a Decision Split](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_decision_splits.htm&type=5&language=en_US)
- [Interact with Synchronized Data Sources](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_interact_with_synchronized_data_sources.htm&type=5&language=en_US)