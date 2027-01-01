---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff661c7bc03c59fb3e29ac224a6a707d8b9f129d5e80262153fe81a4692b7083
title: MDP Re-run Data in API Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_rerun.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_rerun.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46936a2e1d20b62921e81857ceb357f761a2461779267b201a3f767e737bb200
description: Re-run doesn’t initiate the retrieval of new data into the data stream, it reruns the data stream’s existing data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Re-run Data in API Data Streams

Re-run doesn’t initiate the retrieval of new data into the data stream, it reruns the data stream’s existing data.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to rerun, and from the top toolbar, click **Log**.
4. Select the specific data stream job(s) that you want to re-run, and click **Re-run**.
    
    ![api data stream rerun](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_api_rerun.png)
    
    The data stream job(s) are re-run, and the existing data contained in them is updated according to any new changes made to it.