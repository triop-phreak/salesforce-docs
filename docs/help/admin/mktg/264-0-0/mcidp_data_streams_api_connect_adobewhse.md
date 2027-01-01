---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad3254aeb67918cf3e8d1f883c265c6787dbc218b414472d34a5989c83895d3d
title: Adobe Analytics Data Warehouse API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_adobewhse.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_adobewhse.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b642f30308baec678e5fea9b075f45dcd522293e6c5a59ca8526be38a9a65a
description: Adobe Analytics is a Web Analytics service that tracks and reports website traffic and interaction.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adobe Analytics Data Warehouse API Connector

Adobe Analytics is a Web Analytics service that tracks and reports website traffic and interaction.

This connector retrieves data from the ‘Data Warehouse’ reports section in Adobe Analytics. Pulling data from Data Warehouse means that you can’t retrieve Calculated Metrics —— you can only retrieve data for a selection of supported Segments.

- **Channel**: Web Analytics
- **Data Stream Type**:
    - Web Analytics
    - Web Analytics Pages
- **Data Lag**: 1 Day

## Prerequisites

- Valid user & password
- Secret key (Different from the password)
- Permissions to the Data Warehouse Reports Section
- Report Suites that have Data Warehouse enabled – These are also the only Report Suites that you’re able to query (that is, create a Data Stream for).

## Details

When Authenticating Adobe Analytics, you’re required to enter a Username and the Secret Key. For the Username value, you have to combine your User Name and Company Name values in the following format: Username:Company and the Secret Key, is your Shared Secret value in Adobe

If you’re not sure how to find your Shared Secret value in Adobe, go to the User Settings and under the Web Service section, you’ll see a string that is referred to as your Shared Secret.

## General Setup

Select your Account. Account correlates to the ‘Report Suite’ value in Adobe Analytics. Only after segment can be selected at a time. To add more than one segment see the Extended Properties.

In the Fields dropdown list, all Dimension fields are identified with the prefix (ELEMENT) and metrics are prefixed with (METRIC). Calculated fields can’t be selected.

## Extended Properties

- **Override Segments** – This setting is only relevant if you need to query on more than one Segment, as it allows you to enter up to 4 Segment values (which you can’t do from the Segment dropdown at the top). Enter the segment values ids separated by commas. Be advised that the values entered in the Override Segments section overrides any Segment selection you have made in the dropdown at the top. To obtain the Segment ID values from within the Adobe platform, edit a certain Segment and retrieve the ID value from the URL component.
- **Data Stream Type** – The data being pulled is unmapped, so select the Data Stream Type to which the retrieved fields should be mapped to.

## Additional Information

- The Segment List in Marketing Cloud Intelligence Data Pipelines populates ALL the available segments from Adobe, some Segments might not be compatible with Data Warehouse Report Type (as per Adobe’s internal limitation). Thus, if you select a Segment that isn’t supported in Data Warehouse, the Data Stream processing fails with an error message to that effect. If you’re unsure which Segments are supported in Data Warehouse, then as best practice we suggest you verify this from within the Adobe platform prior to creating the Data Stream. To do so, simply check which Segments were populated in the list of Segments in the DW Report Builder itself.
- As for your selection of Dimensions (identified with the prefix ELEMENT) note that you can only combine Dimensions from within the same ‘Group’ (or ‘Type Breakdown’) again, as per an Adobe limitation. The two available groups are ‘Traffic’ and ‘Commerce’. You can’t for example have both 'browserheight' (Traffic) and 'category' (Commerce) as 2 Dimensions queried within the same Data Stream, as each belongs to a different group and would, therefore, cause the Data Stream processing to fail.
- Not all Dimensions are supported in the Data Warehouse Report Type. To find out which Dimensions are supported, drag & drop a Dimension (Element) into the Segment Builder’s Definitions field to find out about its Report Type compatibility.
- In the Fields dropdown list, due to security reasons, all HTML tags are removed from the field names. As a result, field names that have HTML tags (such as < >) won’t match perfectly to their names in Adobe.
- The reporting UI (Adobe Workspace) doesn’t produce a flat CSV report, rather it provides a drill-down report with a limit of only 400 rows. This can be challenging when trying to compare data with maximum granularity.

## Pulling Unique Measurements in Adobe Analytics

The Unique Measurement values will only match those on the Adobe platform for the exact same combination of Dimensions (including Date), but not at any other level and not as a total of these rows of data.

## QA Your Data

**Regular Measurements**

1. Generate a report in the Adobe Data Warehouse Report Builder with the exact same set of Dimensions and Measurements that exist in the Data Stream query, for a certain date range.
2. Create a Report/Pivot table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and measurements for the same date range.
3. Compare the measurement totals and make sure they’re aligned.
4. Make sure that you’ve mapped correctly in terms of entity relationships. Filter the Adobe report for a certain dimension value and make sure that the list of associated Dimensions seen in the Adobe report corresponds to that seen in Marketing Cloud Intelligence Data Pipelines when the same filtering is applied.
5. Make sure that the metric values are aligned.

**Unique Measurements**

1. Generate a report in Adobe DW Report Builder that has the exact same set of Dimensions including Date and unique measurements that exist in the Data Stream query.
2. Create a Report/Pivot table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and unique measurement/s, for the same date range.
3. Instead of comparing the Measurement Totals, compare each line measurement.

![Comparing extended properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_data_api_adobecustom.png)