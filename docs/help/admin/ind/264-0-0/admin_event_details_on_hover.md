---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daef84f7addb4e88d077b0c33ebed744f5fec68d72291e2ba1426b23499dbe11
title: Choose the Life Event Details to Show on Hover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_event_details_on_hover.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_event_details_on_hover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeafcfb2f507c70b0f51ce1997c410a4390fdb44c01042dfa35ca91d743c8dc2
description: When you hover over a life event, an expanded lookup card displays the key fields from the event record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.
products:
  - Health
release: "264"
---
# Choose the Life Event Details to Show on Hover

When you hover over a life event, an expanded lookup card displays the key fields from the event record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.

1. From the object management settings for Person Life Event, select **Compact Layouts**.
2. Create a layout by clicking **New** or clone the System Default layout and edit it.
    
    To clone the System Default layout, click **System Default** and click **Clone**.
3. Enter a label for the compact layout, and add the fields to include.
4. Sort the fields in the order that you want them displayed by clicking **Up** or **Down**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Put the object’s Name field first to provide users context when they hover over a life event.
5. Save the layout.
6. Click **Compact Layout Assignment**, and then click **Edit Assignment**.
7. From the Primary Compact Layout list, select your compact layout.
8. Save your changes.