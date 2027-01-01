---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5331026fa6129a9b40e76a4a9d2dd92e7200b095f506fb64de1f40cd2ebeb1
title: Instagram by Facebook Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_instagram.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_instagram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c6c708cb719561395e776c5a0fb1aa5d176e22f28f40f3d62e816086906d54
description: The Instagram by Facebook API connector retrieves lifetime post data from Instagram using Facebook’s graph API. This connector pulls a larger variety of measurements, such as organic impressions. Instagram by Facebook is a social channel connector, the data stream type is social objects, and there’s no data lag.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Instagram by Facebook Connector in Marketing Cloud Intelligence

The Instagram by Facebook API connector retrieves lifetime post data from Instagram using Facebook’s graph API. This connector pulls a larger variety of measurements, such as organic impressions. Instagram by Facebook is a social channel connector, the data stream type is social objects, and there’s no data lag.

## Additional Information Regarding Instagram by Facebook

- Only Instagram business accounts are supported, personal accounts can't be used.
- The connector shows LIFETIME type measurements. LIFETIME measurements display the accumulated value of the measurement as of the current date.
- When an Instagram data stream is created, all posts from the creation date of your profile are retrieved.
- Entries in the data stream log appear under the extraction date’s processing date, which is listed as Today.
- When processing the data stream, there’s no date selection because data for all posts are retrieved until today and assigned a date value that matches the processing day.
- Measurement data retrieved for all posts is accurate as of the processing date.
- To prevent potential data inaccuracies, data streams in LIFETIME aggregation don’t allow for any failed retrievals to be reprocessed post-failure.
- After data is deleted from an Instagram data stream, the deleted data isn’t accessible for retrieval through reprocessing.
- To reprocess data retrieved in the past without actually deleting any data, for example, to accommodate changes in mapping, use the Re-Run Files option.

- **[Create an Instagram by Facebook Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_instagram_create.htm&release=264.0.0&type=5)**  
    To create and manage Instagram reports, create an Instagram by Facebook data stream.