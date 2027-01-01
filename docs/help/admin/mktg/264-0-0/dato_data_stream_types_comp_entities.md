---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f6c86733a0f9f839f0a5f626da90bcc09420dbc1a21cf370eb3f49ff446081
title: Competitive Data Stream Type Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_comp_entities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_comp_entities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cf11881c8e8e66bf81aca775f66a909617ea51e8aa3835247840dc487306219
description: The competitive data stream type has three entities, with the competitive page entity being the data stream type’s main entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Competitive Data Stream Type Entities

The competitive data stream type has three entities, with the competitive page entity being the data stream type’s main entity.

![Diagram of the competitive stream type relating a competitor to the content of a competitive page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_competitive_diag.png)

Available dimensions:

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

Available measurements: All measurements are LIFETIME measurements.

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