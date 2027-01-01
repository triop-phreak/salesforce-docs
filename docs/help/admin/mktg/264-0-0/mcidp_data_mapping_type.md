---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55366a5aa74b0cdc40c7724dd5690333443601bc23f13afe8b1fd1fd450a690
title: MDP Change the Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_mapping_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d9b57a49d8bbb2b81e46d38c040e29247e8d8822264ffab8ae151ddf7b55ba
description: All data in Marketing Cloud Intelligence Data Pipelines is categorized using data steam types. A data stream type is assigned automatically when data is uploaded. For example, if the data includes advertising data, such as clicks, impressions, and campaigns, MDP applies the Ads data stream type. You can change the data stream type if it isn’t correct, or use a different type.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Change the Data Stream Type

All data in Marketing Cloud Intelligence Data Pipelines is categorized using data steam types. A data stream type is assigned automatically when data is uploaded. For example, if the data includes advertising data, such as clicks, impressions, and campaigns, MDP applies the Ads data stream type. You can change the data stream type if it isn’t correct, or use a different type.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Create a data stream or edit an existing one.
4. At the bottom of the Data Stream page, click **Map to Model**.
5. On the right side, click **Switch Data Stream Type**. A list of the MDP supported data stream types appears.
6. To view available entities and relationships between them, click a data stream type. You can also see a match score between your data source fields and the MDP fields that are available in the data stream type. (This option isn’t available for most API data streams.)