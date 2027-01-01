---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a256bf8e37b6b78afc0bf9d15a1aac4b18588fb4dff471d8ed752307e57997
title: Define Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_how_to_define_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_how_to_define_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 418d15ad619bc91ab3cab2a29cc62f8b729f156cc7d3dd0e5d312eb7c79367a7
description: Follow these steps to define segments in Audience Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Define Segments

Follow these steps to define segments in Audience Builder.

If you do not filter your audience under the Filter tab, Audience Builder defines your segment using the total population.

1. To create a new audience, click an audience from the Audiences page or click **Create Audience**. The audience opens on the Filter tab when you create a new audience definition. The audience opens on Summary tab when you select a saved audience definition.
2. Click the **Segment** tab.
3. Drag your segment criteria over from the Attribute Library, or drag a saved segment from Segment Templates. To refresh your segment counts, click **Refresh Counts**.
4. Edit or cap your segment as necessary.
    - Hover over the segment and click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png).
    - Use the **Segment Criteria** tab to perform these actions:
        - Drag new criteria into the segment.
        - Hover and click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png) to edit the segment criteria label.
    - Use the Advanced Options tab to perform these actions:
        - Enter a Tracking Code
        - Cap your segment by number or percentage of contacts. If the number of subscribers available in the segment exceeds the cap value, the segment includes a random assortment of subscribers left in the segment. Each time you refresh the audience, the segment includes different subscribers.
        - To save your segment criteria, click **Create Template**.
        - Access saved segment templates by clicking **Segment Templates** in the Attribute Library.
    - Refresh any changes by clicking **Refresh**.
    - Click **Done**.
    - Click **Refresh Counts** again to update counts on all segments.
5. Save your audience by clicking **Save**.
6. Publish your audience.