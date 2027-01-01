---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3881ffc70096bea59af1b79ecaeaafd32eb7f4043b2445b4b9f8ecd9dfb330
title: Reach Data in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_reach_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_reach_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bed829d618cec4c53d57c977a29efeb89a7764b20fc4adf2c084543553ed903
description: Reach represents the number of unique visitors exposed to your content over a specified time period. Reach differs from impressions, which includes multiple views by the same visitor.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Reach Data in Marketing Cloud Intelligence

Reach represents the number of unique visitors exposed to your content over a specified time period. Reach differs from impressions, which includes multiple views by the same visitor.

You can't sum Reach data. For example, when analyzing reach in 7-day increments, a user can view your content twice in one week and twice the following week. Each week, the user is counted as a single user, but you can’t add them up because the sum no longer conveys a unique user for the specified time period. Total Reach isn’t a sum of reach calculated in shorter increments. Instead, total reach represents the reach of a page or an individual piece of content in a specific time-frame that includes various types of reach. Cookie- level data is not available when ingesting specific data into Intelligence. To ensure that your report displays the correct data, aggregate your data at the granularity that you want the report to reflect.

- **[Reporting Reach at Multiple Entity Levels](https://help.salesforce.com/s/articleView?id=mktg.dato_data_reach_reporting_entity.htm&release=264.0.0&type=5)**  
    To see reach at multiple levels or different frequencies in Intelligence for example, daily, weekly, or monthly, you create multiple APIs or TotalConnect data streams, differing the entity dimensions or date range per data stream.
- **[Processing Historical Data for Reach Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_reach_processing_historical.htm&release=264.0.0&type=5)**  
    When manually processing data streams, Marketing Cloud Intelligence doesn’t consider the sliding window. Data needs to be processed in one month increments to ensure integrity of reach data is not compromised. You have to be conscious of how your regular retrieval is set up - to ensure that the newly loaded historical data and what you will regularly receive in the data stream are even comparable.
- **[Field Mapping for Reach Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_reach_field_mapping_data_streams.htm&release=264.0.0&type=5)**  
    It’s important to map the day and reach fields correctly in a reach data stream. The mapping can vary depending on the granularity that you’re setting up. Only map the required fields.