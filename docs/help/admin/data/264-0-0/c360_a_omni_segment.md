---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7486c5487eaed1de8ef10b444861f04653d3fb13be8e25347d2c6b6af39d7e34
title: Create a Segment to Qualify the Correct Unified Individuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_omni_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_omni_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d305f602023db1a5ce8eab1b245fcaa64c6d8a9dc9eaf5ed84895767c3dd7223
description: Cumulus creates a segment that qualifies the Unified Individuals they want to use for their journey.
products:
  - Data 360
release: "264"
---
# Create a Segment to Qualify the Correct Unified Individuals

Cumulus creates a segment that qualifies the Unified Individuals they want to use for their journey.

1. Log in to Data 360 and navigate to the **Segments** tab.
2. Click **New**.
3. To choose which data model object (DMO) to segment the audience on, select **Unified Individual**.
4. Name the segment Omnichannel Credit Limit Alert and add a description.
5. Select a publish schedule of **Don’t refresh**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Refreshes overwrite and reset the required Send Relationship setting on the resulting data extension.
6. Add a start date and time and an expiration date.
7. Click **Save**.
8. To build the segment, click **Edit Rules**.
9. Drag the **Credit Limit Met** attribute to the interface.
10. Select an operator of **True**.
11. Click **Done**.
12. Add additional attributes and save additional criteria as needed.
13. Click **Save**.