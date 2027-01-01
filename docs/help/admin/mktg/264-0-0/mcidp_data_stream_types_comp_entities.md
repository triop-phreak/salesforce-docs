---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff5d3be6b881e28555341a976efd572de5022e4c0e753cc7b2aa5bb1d9cc790
title: MDP Competitive Data Stream Type Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_comp_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_comp_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09b2df577c773fe2a9505c8b56500fba301f4be9b356696aa7f4197869dbfc10
description: The competitive data stream type has three entities, with the competitive page entity being the data stream type’s main entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Competitive Data Stream Type Entities

The competitive data stream type has three entities, with the competitive page entity being the data stream type’s main entity.

![Diagram of the competitive stream type relating a competitor to the content of a competitive page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_competitive_diag.png)

**Available dimensions:**

- Competitor:
    - Competitor Name
    - Competitor Size
    - Competitor Description
    - Competitor custom attributes 1–5
- Competitive Page:
    - Competitive Page URL
    - Competitive Page Platform
    - Competitive Page Category
    - Competitive Page custom attributes 1–10
- Competitive Page Content:
    - Competitive Page Content Name
    - Competitive Page Content URL
    - Competitive Page Content Image URL
    - Competitive Page Content custom attributes 1–10

**Available measurements:** All measurements are LIFETIME measurements.

- Competitive Page Level:
    - Facebook Page Likes
    - Facebook New Page Likes
    - Facebook Posts count
    - Twitter Followers
    - Twitter New Followers
    - Twitter Tweets count
    - Retweets
    - Replies Likes (lifetime)
    - LinkedIn Followers
    - Website Traffic
    - Website Visits
    - Avg. Visit duration
    - Search Results
    - YouTube Channel Likes
    - YouTube Channel Views
    - Total Engagement
    - Custom metrics 1–20
- Competitive Page Content Level:
    - Facebook Post Likes
    - Facebook Post Comments
    - Facebook Post Shares
    - YouTube Video Views
    - YouTube Video Likes
    - YouTube Video Dislikes
    - Tweet Likes
    - Tweet Replies
    - Tweet Retweets
    - Competitive Page Content custom metrics 1–10