---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9730ab476bfe4750539db3a5133b63a81f20dcd1c3203e1b90e9af836e1f38a4
title: Copy a Decision Split Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_copy_split_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_copy_split_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8e4fc42bcd08a55d5b60d70cceeda7674d1d21082f154304e90d2d55f144e73
description: To save time, you can copy decision split paths in Journey Builder. After you make a copy, edit the attribute values to make it distinct from other paths. You can't activate a journey when two decision split paths are configured identically.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Copy a Decision Split Path

To save time, you can copy decision split paths in Journey Builder. After you make a copy, edit the attribute values to make it distinct from other paths. You can't activate a journey when two decision split paths are configured identically.

1. Click the activity on the canvas.
2. Click **Edit**.
3. To copy a path, click **Copy**.
4. To make it distinct from other paths, change the configuration of the path’s activities.
5. Click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note The Done button is disabled until all paths in the split are unique.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example A marketer wants to send targeted communications to military service members based on their branch affiliation. The marketer uses a data extension that includes a contact attribute that contains each branch of the military. When configuring the split, the marketer drags the Military Branches attribute into the filter expression. In this example, the marketer standardized the list of values available in the dropdown menu by configuring restricted values. So the marketer selects Army and configures the rest of the path. After configuring the first path, the marketer follows the steps to make a copy and configure it for the Navy. Then the marketer repeats the process to configure paths for the other branches of the military.