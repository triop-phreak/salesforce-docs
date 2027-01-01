---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 877376c0f8f394dd6ca23ba9e52fd5d7d2299c0ce2d1df4f9e263ac73da31163
title: MDP Re-process Data in API Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_reprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_reprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7716c22ae44d87aa87bcfee0ccecf347226c37284f79768a96d2a31de8d8c0
description: Re-process is a common action that updates the data within a selected data stream. The most popular use for Re-process is when a dataset changes on the platform’s side, such as Facebook, and the user wants to pull the update back to Marketing Cloud Intelligence Data Pipelines. This action proactively pulls the new data instead of waiting for a scheduled update to take place (if applicable).
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Re-process Data in API Data Streams

Re-process is a common action that updates the data within a selected data stream. The most popular use for Re-process is when a dataset changes on the platform’s side, such as Facebook, and the user wants to pull the update back to Marketing Cloud Intelligence Data Pipelines. This action proactively pulls the new data instead of waiting for a scheduled update to take place (if applicable).

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream from the list, and from the top toolbar, click **Process** to open the **Process Data** dialog.
4. Select the relevant date ranges for the data that you’re reprocessing.
5. To process data for days that the data steam failed, select **Process Data Stream Failed Days**.
6. Click **Process**. New data is retrieved for the specified date range, including failed retrievals.