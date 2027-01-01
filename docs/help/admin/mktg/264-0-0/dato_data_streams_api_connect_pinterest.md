---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f49fcaee89cd94f7f05af1a3ccd347c687ee17a9a0116d096fa42539c0626e89
title: Pinterest API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_pinterest.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_pinterest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771982c5f6b3bd72aa0ba9aea25e0237ddb03e5bef193e6b455f6fb4702b8edf
description: Pinterest is an online pinboard for collecting visual pieces of multimedia and sharing the content with other users within the platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Pinterest API Connector

Pinterest is an online pinboard for collecting visual pieces of multimedia and sharing the content with other users within the platform.

- Channel: Social
- Data Stream Type: Social Objects

## Prerequisites

Provide a valid Pinterest username and password. After it is authenticated, under Profile select the Profile you want to retrieve.

## Details

- Due to Pinterest API limitations, the connector retrieves posts from the last 90 days, therefore all posts 90 days prior aren’t retrieved.
- Entries in the Data Stream Log appear under the processing date of the extraction date (‘Today’).
- When processing the data stream, there’s no way to define a start and end date, since data for posts is retrieved until today and assigned a date value identical to the day of processing.
- Measurement data retrieved for all posts is accurate according to the date when processing takes place.
- The connector shows LIFETIME type Measurements. LIFETIME Measurements display the accumulated value of the Measurement as of the current date.
- Data Streams with LIFETIME Aggregation don’t allow for any failed retrievals to be reprocessed post-failure, in order to prevent potential data inaccuracies. For example, if a data stream retrieval failed on January 1, 2019 at 8 AM. Even a minute or two later - the data will be updated and refreshed, and what is available for retrieval on the platform will no longer reflect what was attempted to be retrieved a minute or two prior - not to mention how much the data may change by January 2, 2019. Reprocessing that failed retrieval on January 2nd would mean that data that didn’t exist in the platform on January 1 would be attributed to January 1 - a misrepresentation, which could lead to serious inaccuracies.
- Similarly, after data is deleted from a Pinterest data stream, the deleted data won’t be accessible for retrieval through reprocessing, because of the nature of LIFETIME Measurements.
- In order to reprocess data retrieved in the past without actually deleting any data - for example, to accommodate changes in mapping - the Re-Run Files option can be used, which is located under the ‘Log’ button in the Data Streams Management menu.

## QA Your Data

1. Create the desired report in the Pinterest UI for the required date range.
2. Then, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
3. Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
4. Compare the Measurement Totals and make sure they’re aligned.