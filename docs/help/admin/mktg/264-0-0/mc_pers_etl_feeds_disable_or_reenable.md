---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a00b9226158b5d3fc329f6de0bb4e97d19cb5f881dd445902a4e7766c23659e
title: Disable or Re-Enable an ETL Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_disable_or_reenable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eb0a46447ecc82de69b42e4ca59176452c4ee2600c74dee81ed2bb97e69d212
description: Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Disable or Re-Enable an ETL Feed

Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13536e37">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13536e37 ">To manage ETL feeds:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13536e37 ">Feeds role with Cancel permissions</td>

          </tr>
        </tbody>
      </table>

When you disable an ETL feed, keep these considerations in mind:

- Currently running jobs continue to process until completed.
- Queued jobs are automatically canceled.
- Files associated with queued jobs remain in the /inbound folder.
- Disabled feeds pause picking up files automatically.

To disable an ETL feed:

1. From the main navigation, select **Feeds** | **Feeds Dashboard**.
2. Select the feed you want to disable.
3. Click **Disable**.
    
    You can re-enable the feed at any time by clicking the Enable button. Re-enabled feeds automatically pick up ETL files from the /inbound directory.

#### See Also

- [Manage ETL Running Jobs and Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_manage_jobs_and_feeds.htm&release=264.0.0&type=5 "By enabling the Cancel level for the Feeds permission setting, you can manage ETL jobs and feed files directly. This permission level provides the ability to cancel running jobs and archive files.")
- [How Canceled Files are Affected](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5 "How canceled files are affected depends on the state of the job at the time it’s canceled.")
- [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.")
- [Cancel a Running ETL Job](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_cancel_running_job.htm&release=264.0.0&type=5 "With proper Feed role permission settings, you can cancel a running ETL job.")
- [Archive and Restore Files](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&release=264.0.0&type=5 "You can archive files to prevent them from processing. You can restore archived files at any time.")
- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")
- [ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&release=264.0.0&type=5 "Ingest data into Marketing Cloud Personalization using ETL data feeds. ETL integration lets you batch load data using CSV files that are generated externally. Update the catalog, import and export segments, upload historical data, and more. You import CSV files using an SFTP site or uploading them manually.")
- [FAQs for ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_faq.htm&release=264.0.0&type=5 "Answers to frequently asked questions about ETL integration in Marketing Cloud Personalization.")
- [View ETL Files on the SFTP Site](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_files_view_on_sftp_site.htm&release=264.0.0&type=5 "Review processed ETL files after creating SFTP accounts and beginning data transfer. Personalization deletes files after 60 days.")