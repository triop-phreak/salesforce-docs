---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e6222f7b280c294a58de7d9b56703f25fefa1002a8ca54daa83edfe29f99af3
title: Event Time in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_container_basics_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_container_basics_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3421f64c1fe7cbdcad812d6fcd90fb49c7b956ae46c3630e1744e319132a01d7
description: An event date is a time-based attribute in a DMO that is defined at the data stream level during ingestion. A DMO can have multiple event dates. The Event Time Field applies only to DMOs designated with the Engagement category.
products:
  - Data 360
release: "264"
---
# Event Time in Data 360

An event date is a time-based attribute in a DMO that is defined at the data stream level during ingestion. A DMO can have multiple event dates. The Event Time Field applies only to DMOs designated with the Engagement category.

When a segment is processed, only records that have a value for all system date attribute fields are returned. When an Engagement DMO is included in a segment, the segment can process the data records up to 24 months of the event date field. A segment fails if the date range exceeds 24 months. To run the segment again, adjust the event dates to fit this range.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example The Sales Order DMO designates the Purchase Date attribute as the event date field. When you use the Sales Order DMO to create a segment of individuals who made at least $500 of purchases within the past X days, the value of X can’t exceed 24 months.

#### See Also

- [_Salesforce Help_: Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5 "When creating a data stream, select a category or type of data found in that data stream.")
- [_Salesforce Help_: Ingest Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&release=264.0.0&type=5 "To get started with Data 360, you connect a data source, through either data federation or data ingestion. Data federation sets up direct connectivity with data sources. It uses a zero copy integration that eliminates the need to ingest data into Data 360. During data ingestion, data is brought into Data 360 in its original form and stored in a data lake object (DLO).")