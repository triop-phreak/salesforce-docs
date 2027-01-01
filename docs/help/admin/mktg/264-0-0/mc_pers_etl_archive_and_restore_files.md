---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd85287a72188d3627986c47137c5cdd5e47fbfa79b3255c3a1f788d01ac211f
title: Archive and Restore Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_archive_and_restore_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964371ea4f58cbe100d0e43d46bca84f51fc598de3ca4121f673302989c4da90
description: You can archive files to prevent them from processing. You can restore archived files at any time.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Archive and Restore Files

You can archive files to prevent them from processing. You can restore archived files at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53111e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53111e38 ">To archive or restore ETL files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53111e38 ">Feeds role with Cancel permissions</td>

          </tr>
        </tbody>
      </table>

When archiving ETL files, keep these considerations in mind:

- The ability to archive ETL job files requires a Feeds role with Cancel permissions enabled. See [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.").
- You can restore archived SFTP files. However, restoring archived Data 360 files isn’t supported. To re-initiate a CDP Activation ETL, we recommend reinitiating the activation on Data 360 using the same configuration.

To archive SFTP or Data 360 files:

1. From the main navigation, select **Feeds** | **SFTP Files** or **Feeds** | **Data Cloud Files**.
2. Click the the /inbound or Salesforce-Genie-Activation/meta-data directory.
3. Select one or more files that you want to archive. You can archive up to 50 files at a time.
    
    The **Archive** button appears in the upper right corner of the page.
4. Click **Archive**.
    
    The system moves the selected files to the /archived directory.

You can restore up to 50 SFTP files at a time by selecting them from the /archived directory and clicking Restore.

#### See Also

- [Manage ETL Running Jobs and Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_manage_jobs_and_feeds.htm&release=264.0.0&type=5 "By enabling the Cancel level for the Feeds permission setting, you can manage ETL jobs and feed files directly. This permission level provides the ability to cancel running jobs and archive files.")
- [How Canceled Files are Affected](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5 "How canceled files are affected depends on the state of the job at the time it’s canceled.")
- [Verify Feeds Role Permission Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5 "To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.")
- [Disable or Re-Enable an ETL Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5 "Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.")
- [Cancel a Running ETL Job](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_cancel_running_job.htm&release=264.0.0&type=5 "With proper Feed role permission settings, you can cancel a running ETL job.")
- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")
- [ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&release=264.0.0&type=5 "Ingest data into Marketing Cloud Personalization using ETL data feeds. ETL integration lets you batch load data using CSV files that are generated externally. Update the catalog, import and export segments, upload historical data, and more. You import CSV files using an SFTP site or uploading them manually.")
- [FAQs for ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration_faq.htm&release=264.0.0&type=5 "Answers to frequently asked questions about ETL integration in Marketing Cloud Personalization.")
- [View ETL Files on the SFTP Site](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_files_view_on_sftp_site.htm&release=264.0.0&type=5 "Review processed ETL files after creating SFTP accounts and beginning data transfer. Personalization deletes files after 60 days.")