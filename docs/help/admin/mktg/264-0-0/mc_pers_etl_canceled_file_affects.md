---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84985f76a1a463682c806114f8a94cdf0742b0471f089b75266cbeb02e59186f
title: How Canceled Files are Affected
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_canceled_file_affects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d350273e59c67dce3556976304f41ea65c34349388ad98a00419474dfe8c5ae
description: How canceled files are affected depends on the state of the job at the time it’s canceled.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# How Canceled Files are Affected

How canceled files are affected depends on the state of the job at the time it’s canceled.

 
| Job State | Affect |
| --- | --- |
| Running | Job files automatically move from the/processing directory to the /failed directory. |
| Queued | Though queued jobs are cancelled, their associated files remain in the inbound folder. If the feed is re-enabled, any files in the inbound folder are picked up and processed. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Files in all directories are automatically deleted after their retention period expires. See [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.") for file retention limits.

 
| Filer Type | Retention Period |
| --- | --- |
| SFTP files | 60 days |
| Data 360 files | 30 days |

#### See Also

- [Manage ETL Running Jobs and Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_manage_jobs_and_feeds.htm&release=264.0.0&type=5 "By enabling the Cancel level for the Feeds permission setting, you can manage ETL jobs and feed files directly. This permission level provides the ability to cancel running jobs and archive files.")
- [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.")
- [Disable or Re-Enable an ETL Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5 "Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.")
- [Cancel a Running ETL Job](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_cancel_running_job.htm&release=264.0.0&type=5 "With proper Feed role permission settings, you can cancel a running ETL job.")
- [Archive and Restore Files](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&release=264.0.0&type=5 "You can archive files to prevent them from processing. You can restore archived files at any time.")