---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70db40cf492ea1b62ddb3e2c325559b48891c652f16c1b1da4b7536e1b3b5f5
title: MDP Configure Data Stream Refresh and Frequency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a437d18a77ca5403dbe1ebbdbb76cc4e833f36fce70714383e9a614b1dba1029
description: If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Configure Data Stream Refresh and Frequency

If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. At the top right-hand corner of the page, click **Automate Data Refresh**.
    
    ![Configure when to refresh data streams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_refresh_configure.png)
    
    1. To determine when the data stream refreshes, select the **Frequency** from the dropdown.
    2. To determine the time the data stream refreshes, select the **Hour** from the dropdown.
    3. To define the number of days that you want to allow for span days, select the **Statistic Span Days** from the dropdown. For example, you select 10 days and your sliding window is defined for 30 days. When you run the report, you see three different files, each showing 10 days.
    4. To define the number of days back that you want to retrieve data whenever the data stream is processed, starting from yesterday, select the **Sliding Window** from the dropdown.