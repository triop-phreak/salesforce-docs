---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92040e6b928ae2966232c752ef09a5aa82f8ba781a40734690da13f5d08c554d
title: Target and Suppress - Limit the Segment to a Desired Size
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_targeting_and_suppression_limiting_the_segment_to_a_desired_size.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_targeting_and_suppression_limiting_the_segment_to_a_desired_size.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536bcc9e35e5fca2386138ef95b97f963284e4ddcf8f5ea80b1c2aeb8eb90d02
description: Northern Trail Outfitters wants to use Audience Builder to send an offer to all recent buyers of hiking gear. They also want to suppress all contacts sent to yesterday or contacts interested in cycling. The company uses a limited number of promotional SKUs reserved for hiking buyers. And the marketers don’t want to over-send messages to contacts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Target and Suppress - Limit the Segment to a Desired Size

Northern Trail Outfitters wants to use Audience Builder to send an offer to all recent buyers of hiking gear. They also want to suppress all contacts sent to yesterday or contacts interested in cycling. The company uses a limited number of promotional SKUs reserved for hiking buyers. And the marketers don’t want to over-send messages to contacts.

1. Click **Create Audience**
2. Replace the Untitled Audience value with your audience name. Click **Done**.
3. Click **Refresh**.
4. Click the Segment tab.
5. On the Filter tab, select both Product Order Date = 1-7 Days and Product Order Date = 16-30 Days and drag them to the canvas.
    
    ![Filter Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_filter.png)
6. Drag these criteria to the canvas.
    - Product Category = hiking
    - Last Send = yesterday
7. To open the Last Send = yesterday segment, click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png).
8. Change **Is** to **Is Not**. Click **Done**.
9. Change the outside grouping operator from **OR** to **AND**.
10. Click **Refresh**.
    
    ![Revised Filter Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_revised_filter.png)
11. Click the Segment tab.
12. Drag these segments individually to the canvas.
    - Interest = cycling
    - Interest = camping
13. Click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png) on the Interest = cycling segment and name it Cycling. Click **Done**.
14. Click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png) on the Interest = camping segment and name it Camping. Click **Done**.
15. Arrange the segments so that Cyclists appears first, giving it priority.
16. Click **Refresh Counts**.
    
    ![All Segments Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_all_segments.png)
17. Click the Publish tab.
18. Choose a save location.
19. To suppress the group from the audience to publish, deselect the **Cyclists** checkbox.
20. To suppress all individuals interested in camping, deselect the **Remainder** checkbox.
21. Click **Refresh and Publish.**
22. Save this audience to use in the next scenario.
23. Send the email using a simple send, guided send, or user-initiated interaction.