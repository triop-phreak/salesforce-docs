---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f779351d087dd2efb595d165de09b985e817a67ed85f9aca950e903cbd9f26c
title: MDP Define How Updates Affect Existing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d35b17c737d42a5515ca2f93344d37049ea856ae98e0b9bfb8f45a06f3ff8deb
description: Define how new data updates the existing data in the data stream by changing the load mode.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Define How Updates Affect Existing Data

Define how new data updates the existing data in the data stream by changing the load mode.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Create a data stream or edit one.
4. At the bottom of the Data Stream page, click **Advanced**.
5. Select the load mode.
    
    - **Replace** — Replaces and overwrites all existing data with new data based on overlapping dates. Replace is the default and the most commonly used option.
    - **Upsert** — Inserts the new data by updating main entity keys that exist in previous files. New main entity keys are then inserted into the data as new rows of data.
    - **Incremental** — Adds the new data alongside the old data.
    - **Total Replace** — Deletes all existing data every time data is ingested.