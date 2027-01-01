---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87dadf16c18f1463774f30c6e4e78974127785b1a7f5ce6b8f1322fac462095
title: Facebook Post Insights API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbpost.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 315f06d26b956074e692d21e3f5c284f247c1bdb4f4726daa957d3d1298dbcfd
description: Use the Facebook post insight connector to understand data on how users engage with your Facebook post so you can make informed decisions on the content you post. Facebook post insights is social channel connector, the data stream type and there’s no data lagging. Facebook post insights pulls data from Graph API, and Insights.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Facebook Post Insights API Connector in Marketing Cloud Intelligence

Use the Facebook post insight connector to understand data on how users engage with your Facebook post so you can make informed decisions on the content you post. Facebook post insights is social channel connector, the data stream type and there’s no data lagging. Facebook post insights pulls data from Graph API, and Insights.

## Additional Information on Facebook Post Insights

- The connector shows **Lifetime** type measurements. Lifetime measurements display the accumulated value of the measurement for the current date.
- When a Facebook data stream is created, all posts from the creation date of your Facebook profile are retrieved.
- Data streams in Lifetime aggregation do not allow for any failed retrievals to be reprocessed after a failure.
- Entries in the data stream log appear under the processing date of the extraction date (‘Today’).
- There’s no option to select a specific date when processing the data stream. All data for your posts is retrieved up until the processing date and assigned a date value that is identical to the day of processing.
- Measurement data retrieved for all posts is accurate as of the processing date.
- After data is deleted from a Facebook data stream, the deleted data is not accessible for retrieval through reprocessing.
- To reprocess data that was retrieved in the past without deleting any data, use the Re-Run button in the log in the data stream management menu.

- **[Create a Facebook Post Insights Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpost_create.htm&release=264.0.0&type=5)**  
    To track and view Facebook Post insights, create a Facebook Post Insights data stream.