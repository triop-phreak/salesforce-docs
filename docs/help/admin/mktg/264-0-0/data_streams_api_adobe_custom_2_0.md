---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4803a57d64feb70b5bb8b13e7e8ab77eff7611edee24346905c29b10cf72227
title: Adobe Analytics Custom 2.0 API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/data_streams_api_adobe_custom_2_0.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.data_streams_api_adobe_custom_2_0.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89ded5821d3fca450eecb6c9eb15f41a54f767b8eb5b8ec5c329e1740a91d068
description: The Adobe Analytics 2.0 Custom API Connector integrates with the latest Adobe Analytics 2.0 API endpoints. The new custom connector allows for simplified query methods and increased capacity for multiple breakdown reports making it the optimal choice for high volume use cases.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adobe Analytics Custom 2.0 API Connector

The Adobe Analytics 2.0 Custom API Connector integrates with the latest Adobe Analytics 2.0 API endpoints. The new custom connector allows for simplified query methods and increased capacity for multiple breakdown reports making it the optimal choice for high volume use cases.

The standard Adobe Analytics API connector is preset to be accurately mapped to the Data Model, while the Custom connectors require manual setup.

- **Channel**: Web Analytics
- **Data Stream Type**:
    - Ads Conversion Tag
    - Generic
    - Web Analytics
    - Web Analytics Events
    - Web Analytics Tags
    - Web Analytics Pages
- **Data Lag**: 1 Day

## Prerequisites

To connect to Adobe Analytics, you need valid OAuth credentials (Client Id + Client Secret).

## General Setup

Enter your credentials and select the Profile you want to pull data for.

- **Account** – Select the Adobe Analytics account you want to retrieve data for. Account correlates to the Report Suite in Adobe Analytics.
- **Segments** – Select the Segment you want to retrieve data for. This section is optional and you can only select one segment per Data Stream; however, you can add multiple Segment values within the Extended Properties.
- **Fields** – Select the fields you require. You can select up to 3 Dimensions per Data Stream and up to 30 Measurements. Dimension fields are identified with the prefix (ELEMENT) and Measurements are prefixed with (METRIC).

## Extended Properties

- **Override Segments** – Insert the Segment IDs of the segments you want to pull. Only relevant if you want to query more than one segment per Data Stream. Separate each segment ID with a comma.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note The values inserted here override the segment selected in the General Setup section.
- **Date Granularity** – Select the date granularity you want to retrieve your data for:
    - **Daily**
    - **Aggregated**
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note If Aggregated is set, the data is retrieved without a Day Dimension, you must apply a Date in the Mapping Screen.
- **Data Stream Type** – Select one of the available Data Stream Types you want to map your data to. You can only select one type of Data Stream Type in any given Adobe Analytics Custom API Data Stream. You can map into the following Data Stream Types:
    - Ads
    - Conversion Tag
    - Generic
    - Web Analytics
    - Web Analytics Events
    - Web Analytics Tags
    - Web Analytics Pages

## QA Your Data

- Create the desired report in the Adobe Analytics platform for the required date range. Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report, Table Widget, or Pivot Table containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.

## QA Unique Measurements

When Day is selected as the Date Granularity in the Extended Properties, Instead of comparing the Measurement Totals, compare each line measurement.

Using the example below, you can see that each line matches even though the Total doesn’t.

![Comparing extended properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_api_adobecustom.png)

When Aggregated is selected as the Date Granularity in the Extended Properties, look in the Data Stream log within Marketing Cloud Intelligence to identify the processing batches’ date ranges.

- After the date range is identified, create the desired report in the Adobe Analytics platform, with the same Dimensions and date ranges like one of the batches that were found.
- Create a Report, Table Widget, or Pivot Table containing the same Dimensions and Measurements for the same report and date range.
- Instead of comparing the Measurement Totals, compare each line measurement.