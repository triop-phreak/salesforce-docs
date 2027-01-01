---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6360063b21b174f9202ad6fbb6418e2b9daac30a7ff8bed5c8f9e445ebf6ef6
title: Configure a Join Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_use_the_join_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_the_join_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2e7633eb991d5a23c072b6c2bf7c31c45122b222da390dce8aa6fe35d5b570
description: Use a Journey Builder Join activity to bring contacts from two or more paths into a single path.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Join Activity

Use a Journey Builder Join activity to bring contacts from two or more paths into a single path.

1. Drag the activity endpoint to the point on the destination path where contacts join it.
    
    To indicate where path contacts come from and which path they're joining, the join activity is represented by its original path and destination path.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note When a Join merges branches with immediate outcomes, the canvas defaults to the Yes (shortest) path.
2. To name the activity, hover over it, and enter a name.
3. To remove a single join activity from a destination path, hover over the activity on its original path, and click ![edit button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_edit_icon_pencil.jpg).
4. Hover over the point on the destination path where multiple join activities meet to remove multiple joins.
5. Select the paths that you want to disconnect and confirm.
6. Hover over the point on the destination path where multiple joins meet. Then click **Delete**.