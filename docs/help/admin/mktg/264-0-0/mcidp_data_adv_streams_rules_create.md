---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f158c32297ef51a76bb9e0996ccdac3e0c9c489177a2fca76d04d92f04d936d
title: MDP Create a Load Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_rules_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_rules_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdbeea46828f6d6243113fb95ee21beec03df2df451ce0ea4e534a3167552c7f
description: Data load rules filter out unwanted data before you upload data to Marketing Cloud Intelligence Data Pipelines. After you create load rules, they can be applied to data streams.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Load Rule

Data load rules filter out unwanted data before you upload data to Marketing Cloud Intelligence Data Pipelines. After you create load rules, they can be applied to data streams.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Expand **Data Load Rules**.
4. Click **Add New**.
5. In the **General** section, add this information:
    
    - **Name** – Name your load rule.
    - **Match Action** – Select the matching action to use. These match types are available:
        - **Include Rows** – Only data that matches the dimension values defined in the filter is uploaded.
        - **Delete Measurements** – Measurements are removed from the data according to the filter.
        - **Fail the Entire Load** – Any new raw file that meets the criteria doesn’t upload.
    - **Description** – Enter a description to describe what the load rule does.
    - **Date Range** – Enter a data range so that only data that meets the date range is added to the data stream.
    - **Filter Rows Without Measurement Data** – Exclude rows without measurement data. If a row contains “0” or “null”, it isn’t uploaded.
6. In the filters area, define the criteria. (If filters exist, they appear here and can be modified.)
7. To create a new filter, click **Add Filter**.
    
    Define the filter’s details. For example, to exclude a specific campaign, set **Campaign Name** as the dimension, choose **Not Equals**, and enter the campaign name.
    
    ![data stream advanced - filter details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_adv_filters.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note Filters are not case-sensitive .
8. Save your work.