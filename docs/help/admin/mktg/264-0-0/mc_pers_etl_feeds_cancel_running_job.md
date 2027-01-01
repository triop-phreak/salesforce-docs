---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3287a4eee74bd2cff70906873fa0e3a739e7eacc422f816fea0a3baff2f0456c
title: Cancel a Running ETL Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_cancel_running_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_cancel_running_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7de88cde555232ecbd85fef2adb8ee52db740d6acfd2dd4f446e081010fd244d
description: With proper Feed role permission settings, you can cancel a running ETL job.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Cancel a Running ETL Job

With proper Feed role permission settings, you can cancel a running ETL job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95678e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95678e38 ">To cancel a running ETL job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95678e38 ">Feeds role with Cancel permissions</td>

          </tr>
        </tbody>
      </table>

When canceling a running ETL job, keep these considerations in mind:

- The ability to cancel a running ETL job requires a Feeds role with Cancel permissions enabled. See [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.").
- Before canceling a running ETL job, you must first disable the feed. Trying to cancel a job while the feed is enabled results in a prompt to disable the feed first. See [Disable or Re-Enable an ETL Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5 "Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.").
- Canceling an ETL job can affect the job files. See [How Canceled Files are Affected](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5 "How canceled files are affected depends on the state of the job at the time it’s canceled.").

To cancel a running ETL job:

1. From the main navigation, select **Feeds** | **Feeds Dashboard**.
2. Click the feed type that contains the running job that you want to cancel.
3. Select the running job from the job list.
4. Click the **Cancel Job** button that appears next to **Review Execution**.

#### See Also

- [Manage ETL Running Jobs and Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_manage_jobs_and_feeds.htm&release=264.0.0&type=5 "By enabling the Cancel level for the Feeds permission setting, you can manage ETL jobs and feed files directly. This permission level provides the ability to cancel running jobs and archive files.")
- [How Canceled Files are Affected](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5 "How canceled files are affected depends on the state of the job at the time it’s canceled.")
- [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.")
- [Disable or Re-Enable an ETL Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5 "Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.")
- [Archive and Restore Files](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&release=264.0.0&type=5 "You can archive files to prevent them from processing. You can restore archived files at any time.")
- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")
- [ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&release=264.0.0&type=5 "Ingest data into Marketing Cloud Personalization using ETL data feeds. ETL integration lets you batch load data using CSV files that are generated externally. Update the catalog, import and export segments, upload historical data, and more. You import CSV files using an SFTP site or uploading them manually.")
- [FAQs for ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_faq.htm&release=264.0.0&type=5 "Answers to frequently asked questions about ETL integration in Marketing Cloud Personalization.")
- [View ETL Files on the SFTP Site](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_files_view_on_sftp_site.htm&release=264.0.0&type=5 "Review processed ETL files after creating SFTP accounts and beginning data transfer. Personalization deletes files after 60 days.")