---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21586376dc2a831b7c2d808eb488942b45ef72b7634ab75e429acefbbecb292d
title: MDP Apply Parent-Child Relationships to Share Attributes Across Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097e1a5e85b05f91ee1244adc391819bbd3b2a0ae1008a13c9a92f13bd4677bf
description: To share dimensional values across data streams, you can create parent-child relationships.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Apply Parent-Child Relationships to Share Attributes Across Data Streams

To share dimensional values across data streams, you can create parent-child relationships.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Create a data stream or edit one.
4. At the bottom of the Data Stream page, click **Advanced**.
5. Scroll to the **Parent Child** section.
6. From the dropdown, select a parent data stream.
7. Define how to update data.
    
    - **Update Attributes** — Update existing mapped attributes across all data streams in the parent-child data pool. The update occurs based on matching entity keys each time data is ingested.
    - **Inherit Attributes and Hierarchy** —The data stream’s mapped attributes and media buy, campaign, and site hierarchy are updated across other data streams in the parent-child data pool. The update occurs based on matching entity keys each time data is ingested.
    - **Update Attributes and Hierarchy** — Update the existing mapped attributes and media buy, campaign, and site hierarchy across all data streams in the parent-child data pool. The update occurs based on matching entity keys each time data is ingested.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note These permissions replace the previous checkboxes: **Update Entities’ Attributes When They Change** and **Override Dimension Hierarchies**.