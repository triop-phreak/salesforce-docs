---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae75e468a6b56131b6219c0e8763b077c14fe8fc271faa3bbc3007aa1d35caf8
title: MDP Uploading Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00eb79ad0f08691f185da2677a0510fdf8589000a612d8b7286848ac9eeea29d
description: One of the most crucial steps when working with Marketing Cloud Intelligence Data Pipelines, is uploading data. Since MDP supports numerous types of data, you can choose from many different ways to upload it. During the upload stage, you can map your data to determine which fields appear in MDP and you can even create custom calculated fields to get the most out of your data. All these actions are done in the Import tab.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Uploading Data

One of the most crucial steps when working with Marketing Cloud Intelligence Data Pipelines, is uploading data. Since MDP supports numerous types of data, you can choose from many different ways to upload it. During the upload stage, you can map your data to determine which fields appear in MDP and you can even create custom calculated fields to get the most out of your data. All these actions are done in the Import tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Creating a new help portal takes time. We're in the process of creating all the necessary topics for MDP. New content will become available over the next several months.

- **[MDP Create Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams.htm&release=264.0.0&type=5)**  
    Whenever you upload data, data streams are created. These data streams can be referenced throughout the MDP platform, for example in pivot tables and reports. There are several methods available for creating data streams in Marketing Cloud Intelligence Data Pipelines. You can use an API connector to connect via API, TotalConnect to upload external files, or LiteConnect if you have data from a single source. You can choose which method is best for you.
- **[Mapping Your Source Data in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping.htm&release=264.0.0&type=5)**  
    Mapping connects the source fields in your uploaded file to the corresponding Marketing Cloud Intelligence Data Pipelines fields. MDP uses machine learning algorithms to map your data. The mapping process is similar regardless of which method you use to upload your data, with some minor differences. If you’re using an API connector to upload your data, MDP automatically maps the fields for you, but you can make changes to the mapping. If you’re using TotalConnect, MDP identifies the most suitable data stream type according to your data and offers an initial mapping suggestion.
- **[MDP Advanced Settings in Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams.htm&release=264.0.0&type=5)**  
    Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.
- **[Data Stream List](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_list.htm&release=264.0.0&type=5)**  
    View, manage, and create data streams from the Data Stream List, in the Import tab.