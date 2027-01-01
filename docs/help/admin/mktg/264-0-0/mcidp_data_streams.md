---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c344908ecde362494f85cd83b94b96c100a1080a95ddbc85056977d0c00e41d8
title: MDP Create Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3f38db7ae3066c1973caabbe475b20f4210b0d91719cdb9773d095aff3a5c59
description: Whenever you upload data, data streams are created. These data streams can be referenced throughout the MDP platform, for example in pivot tables and reports. There are several methods available for creating data streams in Marketing Cloud Intelligence Data Pipelines. You can use an API connector to connect via API, TotalConnect to upload external files, or LiteConnect if you have data from a single source. You can choose which method is best for you.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create Data Streams

Whenever you upload data, data streams are created. These data streams can be referenced throughout the MDP platform, for example in pivot tables and reports. There are several methods available for creating data streams in Marketing Cloud Intelligence Data Pipelines. You can use an API connector to connect via API, TotalConnect to upload external files, or LiteConnect if you have data from a single source. You can choose which method is best for you.

- **[Creating Data Streams with TotalConnect](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_tc.htm&release=264.0.0&type=5)**  
    If you need to upload data from a source and no API connector exists, you can create a data stream with TotalConnect. For example, if you have a proprietary dataset in Excel, CSV, or another file format, or if a custom report is sent to you by a data partner that is beyond the scope of what their API can provide.
- **[MDP Creating Data Streams with API Connectors](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api.htm&release=264.0.0&type=5)**  
    API connectors enable you to easily connect data sources such as Google Ads or Facebook to Marketing Cloud Intelligence Data Pipelines. When you connect an API connector, an API data stream is created that automatically maps the data fields the vendor provides to the MDP data model, allowing you to access your information.
- **[MDP Creating Data Streams with LiteConnect](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite.htm&release=264.0.0&type=5)**  
    With LiteConnect, you can upload a file into Marketing Cloud Intelligence Data Pipelines as is and utilize the data automatically. You don’t need to consider the predefined structure and constraints of the data model or map fields.