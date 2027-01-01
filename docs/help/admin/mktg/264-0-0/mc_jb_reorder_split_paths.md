---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f614c8c55a1b530663305ea24a30bcdc8fccc26e860fef573b2e674d443c1ce7
title: Reorder Decision Split Paths
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_reorder_split_paths.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_reorder_split_paths.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5f24a7f73060f19cc8396a3d6c3895e79bd3cc336c73d7fb7c447dec044ff2c
description: Journey Builder evaluates contacts that reach a Decision Split activity against the split’s filter criteria in succession from top to bottom on the canvas. You can change the order of the paths.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Reorder Decision Split Paths

Journey Builder evaluates contacts that reach a Decision Split activity against the split’s filter criteria in succession from top to bottom on the canvas. You can change the order of the paths.

1. Click the split activity.
2. Click **Edit**.
3. To change the order of a Decision Split's paths, click a path, and drag it into the desired position in the succession.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If the path you moved was named, it keeps its name. If the path you moved wasn't named, it takes the name of the path it replaced.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example After configuring a Decision Split, a marketer realizes that subscribers who abandoned a purchase could also meet the criteria for Active Subscribers or Lapsed Subscribers. The current configuration would separate these subscribers regardless of whether they meet the criteria for Abandoned Cart. The marketer decides to move the Abandoned Cart path to the first position in the split. The marketer follows these steps to reorganize the split. As a result, contacts are evaluated according to the value in the Abandoned Cart attribute first, then for Active Subscriber and Lapsed Subscriber attribute values. This evaluation lets the marketer send targeted communication to subscribers who abandoned a purchase regardless of the subscribers' status.