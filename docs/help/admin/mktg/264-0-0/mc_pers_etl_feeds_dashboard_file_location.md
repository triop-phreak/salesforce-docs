---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78eeb4eb86196c9f8e164d37db91b562e45d0b3303f2399ee0234fba613e96c0
title: SFTP File Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_dashboard_file_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_file_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f761bfe17012bc80f4b34b38aedddd460c86d5831f5d573e6d70a6e02f9eb418
description: During ETL feed processing, Personalization moves feed files into folders shown on the SFTP files screen.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# SFTP File Locations

During ETL feed processing, Personalization moves feed files into folders shown on the SFTP files screen.

  
| Folder | Feed File Location When | Job Status |
| --- | --- | --- |
| **inbound** | The ETL job hasn’t yet started. | Initialized, Queued, or Preparing |
| **outbound** | Used for Segment Exporter jobs. |   |
| **processing** | The ETL job is processing the file. | Running |
| **processed** | The ETL job completed successfully. | Complete |
| **failed** | An error occurred during feed processing. | Error |

#### See Also

- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")