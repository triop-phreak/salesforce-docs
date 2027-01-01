---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f44452826d788c0b1983c2d9d83baced194ed6cdc628af8489dc2e1d01cbbee
title: Archiving in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71ca2f7de9b65a1e88db194d0eedfc34edd28925b91ea8a4ab2ef064ccf813ed
description: If you have a lot of data that you no longer use but want to keep, you can archive it . You can pull up archived data from previous time periods to use in reports.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Archiving in Marketing Cloud Intelligence

If you have a lot of data that you no longer use but want to keep, you can archive it . You can pull up archived data from previous time periods to use in reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The archiving feature is a premium feature available for purchase.

Archiving is based on a time window in which data is available to the user (called hot data). Data prior to the time window (called cold data) is archived and isn’t available in queries. For example, if you set a time window of 730 days, data from over two years ago is archived.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Archived rows are calculated separately from regular rows (hot rows) and don’t affect the hot row limit.

## How Does Archiving Affect Data?

With the exception of reports, archived data isn’t available in queries on the platform or through the Marketing Cloud Intelligence API.

Updating archived data via data streams is available for a limited number of uploads per day. Updating occurs automatically when the data stream contains the relevant dates. When the workspace exceeds the number of uploads allowed, it stops updating it until the next day.

The archiving window looks for the actual date range, not the processing date range. Therefore, you can’t include additional filters. Dates above the time window are disabled. For example, if your archiving window is defined as 365 days, and today’s date is 1/1/2020, you can’t choose dates before 1/1/2019.

When your archived data reaches the limit for the workspace, the data streams that are trying to update archived data fail. Data streams that are updating hot data work as expected.

- **[Include Archived Data in a Report](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_archiving_setup_data.htm&release=264.0.0&type=5)**  
    If you’re an Admin, you can run reports to retrieve archived data.