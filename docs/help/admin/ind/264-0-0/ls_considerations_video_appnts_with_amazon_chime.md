---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a95a40ee95bba05423e6869d34dbee5047dde9fba7671c22224f7739b1ed87
title: Considerations for Video Appointments with Amazon Chime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ls_considerations_video_appnts_with_amazon_chime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ls_considerations_video_appnts_with_amazon_chime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f791aa981feb4b6e0691177de9116870246a0b29413af2e1768227bcf32a2338
description: Here are some things to keep in mind when you set up video appointments with Amazon Chime.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Video Appointments with Amazon Chime

Here are some things to keep in mind when you set up video appointments with Amazon Chime.

- For Health Cloud customers who use Salesforce Scheduler, video calls are currently available only to customers in Australia, Brazil, Canada (except Ontario), Finland, France, Ireland, Israel, Italy, Japan, Mexico, New Zealand, Spain, Switzerland, United Kingdom, and the United States.
- To access Amazon Chime web Integration, users need at least one Video Calls Add On license.
- Video appointments with Amazon Chime are available in the Salesforce Lightning Console and Experience Cloud sites, but aren’t available in Lightning Out.
- Salesforce Scheduler APIs don’t support video appointments with Amazon Chime.
- Amazon Chime doesn’t support asset scheduling, multiresource scheduling, and partner and contractor use cases. Only the assigned resource and customer can join an Amazon Chime video call.