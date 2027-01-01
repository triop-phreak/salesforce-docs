---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99b1c1df75f71d5d796f8acfc065ae7b72a7bc4486c88cd37e3e392bef7af292
title: Direct Retrieval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_create_tech_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_tech_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e0d6331462fc8d994cbb757ec1864a006784329f3da724586a43174820079ff
description: Direct retrieval solves the bottlenecks that can occur when processing a large number of files in between retrieval cycles. It also helps in managing the data stream’s execution log, which can be a challenge when the number of files that accumulate between processing cycles is in the thousands.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Direct Retrieval

Direct retrieval solves the bottlenecks that can occur when processing a large number of files in between retrieval cycles. It also helps in managing the data stream’s execution log, which can be a challenge when the number of files that accumulate between processing cycles is in the thousands.

Direct retrieval takes all the files that accumulate between retrievals and merges them into one large file. This process reduces the job queue into a single processing job, which makes the processing action faster and easier to manage and maintain.

If you use this option, make sure that your files are of an “incremental nature.” Data from one file doesn’t replace data in other files, but rather adds to the data in other files. For example, if you have the same key in two separate files, both of the files’ rows appear in the merged file. When the file is uploaded to the database, the measurements are summed together. If the accumulated files are supposed to replace each other’s data, direct retrieval doesn’t work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Direct retrieval is only available for Amazon S3, Microsoft Azure, and Google Cloud Storage.