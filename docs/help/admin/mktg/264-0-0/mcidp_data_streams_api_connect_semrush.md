---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdd078d9023d8a7ced4084f2714a212c25c0cdc5c57cd654886f811b57afaf6e
title: SEMrush API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_semrush.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_semrush.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea7e2f94cb15055e0de0ea8c734283d611a73229d4d0e0510f12a755a5f615f7
description: SEMrush is a competitive research platform that allows you to analyze your competitors' domains, looking into their traffic, relevant keyword, and so on, SEMrush offers different types of data so you can set up the connector to your liking.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# SEMrush API Connector

SEMrush is a competitive research platform that allows you to analyze your competitors' domains, looking into their traffic, relevant keyword, and so on, SEMrush offers different types of data so you can set up the connector to your liking.

- **Data Lagging**: 0 Days

## Prerequisites

SEMrush API key. An API key is available as part of the [SEMrush API package](https://www.semrush.com/api-documentation/). When purchasing a package, note that Marketing Cloud Intelligence Data Pipelines uses 'line' requests for live data only.

## Details

- You can validate the data by comparing the Marketing Cloud Intelligence Data Pipelines view to the table view under each report type, according to the report you chose to retrieve.
- SEMrush displays in its platform either live data or historical data aggregated to a month granularity. Marketing Cloud Intelligence Data Pipelines retrieves only live data from SEMrush, so data will start to aggregate from the stream's creation date moving forward. Note, however, that unlike SEMrush, that doesn't enable viewing the data in a daily granularity, Marketing Cloud Intelligence Data Pipelines enables this view.
- Since the report available in SEMrush displays only the current date's data, you won’t be able to reprocess past dates in SEMrush streams.
- The SEMrush data is different in structure from the 'Search Keyword' data model. For example, the 'Position' field is defined as a Dimension in SEMrush, but as a Measurement in Marketing Cloud Intelligence Data Pipelines. Furthermore, in SEMrush the 'Keyword Name' might be linked to several different 'Position' values. Mapping the data 'as is' might cause discrepancies. The best practice for mapping SeEMrush data is to make sure the 'Keyword Name' and 'Position' fields are linked in a 'many to many' relationship. Another option is to concatenate the two fields together to create a unique 'Keyword Key' for every pairing instance.
    
    ```
     csv['keyword_name']+ csv['position'] 
    ```
    
    Then map the 'Keyword Name' to the 'Keyword Name' field in the 'Search Keyword' data model, and map the 'Position' to the 'Keyword Custom Attribute' field.

## General Setup

- Choose the Report you want to retrieve:
    - Domain\_organic\_search\_Keywords - corresponding with the 'Positions' report in Semrush Buyer untargeted Segment Performance report - corresponding with the 'Competitors' report in Semrush.
- Enter the domain you want to retrieve data for. If no domain is entered, the stream fails .
- Choose the Database Type. This refers to the Databases available at the top of the report.
- Select the appropriate Data Stream Type.