---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33650cb803a0c7571c791a178292d2e4f1c2a143c78fd8fa84fdc3b4c139a991
title: ETL Processing Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_dashboard_statistics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_statistics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baaaa630954ecf3625f5eaffe6e8e05c8df2b129c3bae82434a8f002cebc1e99
description: While processing an ETL job, Personalization continuously tabulates and displays statistics for the job in progress.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# ETL Processing Statistics

While processing an ETL job, Personalization continuously tabulates and displays statistics for the job in progress.

 
| Statistic | Description |
| --- | --- |
| **Extracted** | Number of rows that Personalization has extracted from feed files during the ETL job. For ETL feeds in which multiple rows are transformed for an object, this value can exceed the Transformed value. |
| **Transformed** | Number of objects to which Personalization has applied the changes from the ETL feed. |
| Loading Statistics: | \- |
| **Staged** | Number of objects staged. For test ETL runs, Personalization stages but doesn’t commit the changes. Otherwise, objects are staged and committed at the same time. |
| **Commits** | The number of objects in the system that Personalization has committed. Commits apply to operations that overwrite existing Personalization data with new data from the feed file. With a live streaming feed, such as from the FTP service, commits occur automatically. |
| **Success** | Number of successful commits to the rest of the system. |

#### See Also

- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")