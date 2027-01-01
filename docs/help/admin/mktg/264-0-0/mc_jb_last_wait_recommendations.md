---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74461ec1b7b923779eb1a57807f3d7459315580eead4301902ee9f215220c501
title: Journey Builder Last Wait Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_last_wait_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_last_wait_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3146716ab075e2048a73623def4847ca59b2549474854598dd91d25fb86d101
description: For better journey management and orchestration, we removed the final wait requirement as of the Summer ’25 release. Journeys created after the Summer ’25 release no longer include a final wait activity by default.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey Builder Last Wait Recommendations

For better journey management and orchestration, we removed the final wait requirement as of the Summer ’25 release. Journeys created after the Summer ’25 release no longer include a final wait activity by default.

## Journey Copies and Versions

If you copy a journey created before the Summer ’25 release, the journey structure remains regardless of journey status. The last wait isn’t automatically removed from journeys when you copy them. However, you can remove the final wait activity if it’s not needed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

You built a journey on January 6, 2025, which was created with the default final Wait by Duration before exit. After the Summer ’25 release, you copy this journey, and the last wait activity persists. The last wait isn’t automatically removed in journeys created before the Summer ’25 release or in copies of those journeys.

## Journey Goals and Joins

If you want to evaluate contacts against [goal criteria](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_goals.htm&type=5&language=en_US) one last time before exiting the journey, add a Wait By Duration activity before each exit path. When you configure the final wait activity tof a journey, we suggest setting the duration to be 3 minutes or less.

When you use a [Journey Builder join activity,](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_the_join_activity.htm&type=5&language=en_US) there must be an activity between the join and the exit path.