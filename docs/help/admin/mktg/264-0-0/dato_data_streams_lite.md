---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66d58388eb670b68cc817659bc1ddd591e0fb64747ea97039f898ae0bdb944c4
title: Creating Data Streams with LiteConnect in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_lite.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ebaac0c2b1aa7f417cea8459378ceb9fa92fce372d97cba479d20f6ef92b26e
description: With LiteConnect, you can upload a file into Marketing Cloud Intelligence as is and visualize the data automatically. You don’t need to consider the predefined structure and constraints of the data model or map fields.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Creating Data Streams with LiteConnect in Marketing Cloud Intelligence

With LiteConnect, you can upload a file into Marketing Cloud Intelligence as is and visualize the data automatically. You don’t need to consider the predefined structure and constraints of the data model or map fields.

Use LiteConnect when you have a single data source and no harmonization is required. If you have multiple data sources that must be harmonized, use other upload methods, such as TotalConnect or API Connectors.

When uploading data, be aware of the data limits:

- Direct upload: 40 MB / 150 million rows (subsequent)
- Email: 30 МB / 150 million rows (subsequent)
- Retrieval: 500 GB / 150 million rows (subsequent)

- **[Create a Data Stream with LiteConnect in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create.htm&release=264.0.0&type=5)**  
    Create a LiteConnect data stream to upload a single data source as is without any manipulations. You can upload any flat file.
- **[Harmonizing LiteConnect with Other Data Sources](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_harmonize.htm&release=264.0.0&type=5)**  
    You can harmonize or integrate LiteConnect data streams with other data streams using Vlookup, data fusion, or calculated dimensions. However, LiteConnect data streams are naturally harmonized at the date level, so you can consolidate measurements by date.

#### See Also

- [Creating Data Streams with TotalConnect in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc.htm&release=264.0.0&type=5 "If you need to upload data from a source and no API connector exists, you can create a data stream with TotalConnect. For example, if you have a proprietary dataset in Excel, CSV, or another file format, or if a custom report is sent to you by a data partner that is beyond the scope of what their API can provide.")
- [Creating Data Streams with API Connectors in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api.htm&release=264.0.0&type=5 "API connectors enable you to easily connect data sources such as Google Ads or Facebook to Marketing Cloud Intelligence. When you connect an API connector, an API data stream is created that automatically maps the data fields the vendor provides to the Marketing Cloud Intelligence data model, allowing you to access your information.")