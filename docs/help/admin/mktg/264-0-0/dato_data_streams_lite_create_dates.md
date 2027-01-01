---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619e220d49887fbee249f7f309013e6ea49b5b7efdb8611429d35f86220212d8
title: Date Values in LiteConnect Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_lite_create_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b86871a79c0336e884dd228232fd84eb1ed8b2bc315aa165e213c17ce4189533
description: A LiteConnect data stream has two date columns. The date changes according to the source data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Date Values in LiteConnect Data Streams

A LiteConnect data stream has two date columns. The date changes according to the source data.

![LiteConnect date columns example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_lite_date_columns.png)

The DAY column (1) contains the date value as interpreted by Marketing Cloud Intelligence. You can’t edit this column. The DATE column (2) is the actual date column that comes from the source file. Marketing Cloud Intelligence automatically assigns the DAY value to the first date column that it finds in the source file.

If the source file has more than one date column, select a different date to go by instead of the one that Marketing Cloud Intelligence selected.

If the uploaded source file doesn’t have a date column but has measurements, the Yesterday day value is automatically assigned. A measurement must have a date.

![LiteConnect showing default date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_lite_default_date.png)

If the uploaded file contains only dimensions, the day value is empty because it isn’t required.

![LiteConnect showing void dates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_lite_void_date.png)