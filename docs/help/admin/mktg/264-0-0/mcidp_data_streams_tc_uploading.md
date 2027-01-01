---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0419f74de680d793cc694b8faaf8b4e2c7ee5ed05694bf6bc8fa3725fc55a2
title: MDP Create a Data Stream with TotalConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_tc_uploading.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_tc_uploading.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 915bff783782a915f5821b72af0b23f1fe40bbb35289eb8d15c5fa8387308395
description: You can upload data manually, automatically using FTP, or an email address, or by scheduling an update with a technical vendor.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Data Stream with TotalConnect

You can upload data manually, automatically using FTP, or an email address, or by scheduling an update with a technical vendor.

When uploading data, be aware of the data limits:

- Direct upload—40 MB / 15 million rows (subsequent)
- Email—30 МB / 15 million rows (subsequent)
- Import—500 GB / 15 million rows (subsequent)
- FTP—500 GB / 15 million rows (subsequent)

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Click **\+ icon**. to add a new data stream
4. Click **TotalConnect**.
5. To upload a file, drag it to the center of the page.
6. To use a technical vendor, select the technical vendor from the list.
7. To use a template, click **Use Template**.

After the data uploads, a preview screen appears. For information about viewing the source data and how to change it, see [MDP Preview Source Data](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_tc_preview.htm&release=264.0.0&type=5 "After you upload your data with TotalConnect, a preview of your source data lets you see how MDP reads the raw data, including fields and their types. The table reflects all the fields (columns) from your source file. Each field is defined with a type—text, number, or date—and you change the type if needed. You can also change the date format.")