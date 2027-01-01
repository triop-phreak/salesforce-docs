---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca43572851aacc4eb3920f8ec6464891d15b950735db2e3981e198796ee427df
title: Data Stream Jobs Data Stream Type Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_jobs_stream_dimensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_jobs_stream_dimensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57ce5d7b8162f5902399b5e9d30deb1f205676adc3bd660414150ce0cf462897
description: The data stream jobs data stream type contains these dimensions and measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream Jobs Data Stream Type Entities

The data stream jobs data stream type contains these dimensions and measurements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Data stream jobs dimensions can’t be harmonized.

This table lists all of the available dimensions.

 
| Dimension | Description |
| --- | --- |
| Data Stream Job Data End | The last data date included in the file. |
| Data Stream Job Data Start | The first data date included in the file. |
| Data Stream Job Date | The date (ddMMYY) in which the file started processing. |
| Data Stream Job End Execution Time | The date (ddMMYY) in which the file finished processing. |
| Data Stream Job Excluded | Receives either a TRUE or FALSE value, indicates whether the file is excluded from reprocessing. |
| Data Stream Job File | The name of the file. |
| Data Stream Job Id | A unique ID given to the file or API run. |
| Data Stream Job Length | Indicates how long it took for the file to process (HH:mm:SS). |
| Data Stream Job Origin | Receives one of the following values - Create, Upload, Recreate, Workflow, or Bucket Data Upload (manual changes). |
| Data Stream Job Reason | Details the reason the data stream failed to process. |
| Data Stream Job Size | The File size. |
| Data Stream Job Source | Receives one of the following values - Upload, Mail, SFTP, or API. |
| Data Stream Job Start Execution Time | The date (ddMMYY) in which the file started processing. |
| Data Stream Job Status | Whether the run was successful or not. |
| Data Stream Job User | The Marketing Cloud Intelligence username of the person responsible for the run or upload. |

This table lists all of the available measurements.

Available Measurements  
| Dimension | Description |
| --- | --- |
| Data Stream Job Added Rows | The number of rows that were added to the platform. |
| Data Stream # Of Added Rows | The total number of rows that were added to a processed data stream according to the rules of the data stream. |
| Data Stream Job Source Rows | The number of rows in the original file. |