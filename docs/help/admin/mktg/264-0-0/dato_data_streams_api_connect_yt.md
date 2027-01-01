---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6a3e516eb955f38162356110c6b14a9dc2bbc1d21a07ef70fdb2ab0cc64154
title: YouTube Ads API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_yt.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_yt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfc000fa8e34f92e4d9245270552b9e3ca985c0e0cb7e193c9c1eeeeed516b02
description: "Use YouTube ads to discover videos in various ways: by searching on the YouTube search page, clicking suggested videos on the watch page, or choosing a video from the homepage feed. You can use YouTube ads to advertise more effectively to people who are searching for your product or brand. The YouTube ads connector is a display connector with a data lag of one day."
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# YouTube Ads API Connector in Marketing Cloud Intelligence

Use YouTube ads to discover videos in various ways: by searching on the YouTube search page, clicking suggested videos on the watch page, or choosing a video from the homepage feed. You can use YouTube ads to advertise more effectively to people who are searching for your product or brand. The YouTube ads connector is a display connector with a data lag of one day.

## Additional Information for the YouTube Ads Connector

- YouTube ads connector pulls data from the Google Ads API.
- The sliding window for the YouTube Ads API connector is 7.
- Precision issues could be present in Video Completion measurements resulting in slight discrepancies in the data.
- You could experience discrepancies in the video completion percentage (%) Measurement. Marketing Cloud Intelligence calculates Video Completion % differently than YouTube. YouTube has two TrueView Video Ad Formats – In-stream and In-discovery (FKA – In-display), and a different calculation is performed for each format:
    
    - For In-stream: % \* impressions / 100
    - For In-discovery: % \* video views / 100
    
    Marketing Cloud Intelligence calculates both of these formats as In-Stream format.
- Use an IF formula based on the Media Buy Name to differentiate between the two streams, for example:
    
    Video Completion 75%:
    
    `IF(csv['media_buy_name'] contains 'InDiscovery', NUMBER(csv['video_completions_75']*csv['video_views']/csv['impressions'], csv['video_completions_75'])`

- **[Create a YouTube Ads Custom Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ytcustom_create.htm&release=264.0.0&type=5)**  
    To track and view YouTube ads, create a YouTube ads data stream.