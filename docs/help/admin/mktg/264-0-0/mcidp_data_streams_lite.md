---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc628dafe230ea642851b8053258ca865766e668fa7f1a6227f21b988369a98e
title: MDP Creating Data Streams with LiteConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_lite.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53aa9c26b9377f3334f70e822822bb42d883008c59676e2932d1dc9695aa8c0b
description: With LiteConnect, you can upload a file into Marketing Cloud Intelligence Data Pipelines as is and utilize the data automatically. You don’t need to consider the predefined structure and constraints of the data model or map fields.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Creating Data Streams with LiteConnect

With LiteConnect, you can upload a file into Marketing Cloud Intelligence Data Pipelines as is and utilize the data automatically. You don’t need to consider the predefined structure and constraints of the data model or map fields.

Use LiteConnect when you have a single data source and no harmonization is required. If you have multiple data sources that must be harmonized, use other upload methods, such as TotalConnect or API Connectors.

When uploading data, be aware of the data limits:

- Direct upload: 40 MB / 150 million rows (subsequent)
- Email: 30 МB / 150 million rows (subsequent)
- Retrieval: 500 GB / 150 million rows (subsequent)

- **[MDP Create a Data Stream with LiteConnect](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite_create.htm&release=264.0.0&type=5)**  
    Create a LiteConnect data stream to upload a single data source as is without any manipulations. You can upload any flat file.
- **[MDP Harmonizing LiteConnect with Other Data Sources](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite_harmonize.htm&release=264.0.0&type=5)**  
    You can harmonize or integrate LiteConnect data streams with other data streams using Vlookup, data fusion, or calculated dimensions. However, LiteConnect data streams are naturally harmonized at the date level, so you can consolidate measurements by date.

#### See Also

- [Creating Data Streams with TotalConnect](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_tc.htm&release=264.0.0&type=5 "If you need to upload data from a source and no API connector exists, you can create a data stream with TotalConnect. For example, if you have a proprietary dataset in Excel, CSV, or another file format, or if a custom report is sent to you by a data partner that is beyond the scope of what their API can provide.")
- [MDP Creating Data Streams with API Connectors](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api.htm&release=264.0.0&type=5 "API connectors enable you to easily connect data sources such as Google Ads or Facebook to Marketing Cloud Intelligence Data Pipelines. When you connect an API connector, an API data stream is created that automatically maps the data fields the vendor provides to the MDP data model, allowing you to access your information.")