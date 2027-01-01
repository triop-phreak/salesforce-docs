---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c7ee2e3b668c886d79933e5801cdec7f088b9a4b57aec250791a931fd276ae
title: Monitor Masking Jobs from the Jobs Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_jobs_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8628a9e2f560bd5493265f5c86709d6b553f8d0b1a0a0d917b0fc57bbcdf62
description: Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.
products:
  - Salesforce Platform
release: "264"
---
# Monitor Masking Jobs from the Jobs Tab

Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

The Jobs page displays the currently pinned, list view of your sandbox masking jobs, which includes both running jobs and completed jobs. To access the page, select the Jobs tab from the Data Mask & Seed app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note The Jobs tab is only available in sandboxes. It doesn’t appear in production orgs.

The Jobs page offers you the following choice of list views:

- All jobs - display all masking jobs
- Automatic after refresh - display only masking jobs that are automatically run following sandbox refresh
- Automatic after refresh - display only masking jobs that are automatically run following sandbox refresh
- My view - display a customized list view of masking jobs where you choose which fields (columns) appear and their order
- Recently viewed - display recently viewed masking jobs
- Scheduled jobs - display only masking jobs started by schedule

When the selected list view has no masking jobs, the page displays the message ‘_Nothing to see here_’.

For each listed masking job, the UI presents the following columns of information, from left to right:

- Name - the masking job's session id, in the form DM-<nnnnnnnnnn>, such as DM-0000000153. You can click the session id to open the Job Session <session id> page that reports masking job details
- Policy Name - name of the policy that the masking job used
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)
    
    Note If in the Associated PII section of the Data Mask & Seed Home page, you clicked the Delete button for any of the sandbox objects Case Comments, Email Messages, or Chatter Comments, the application launched a masking job to delete the records from these objects. In the Jobs page, the associated Policy Name column of these masking job entries displays either Delete Case Comments, Delete Email Messages or Delete Chatter Comments.
- Status - masking job status, either Running, Completed, Completed with Errors, or Canceled
- Start Time (local machine) - date (MM/DD/YYYY), time (HH:MM AM/PM) that the masking job started running
- End Time (local machine) - date (MM/DD/YYYY), time (HH:MM AM/PM) that the masking job completed
- Type - Manual (job started by user from the UI) or Scheduled (job started automatically by a user-defined schedule)
- Each row (listed job) has a down-arrow icon in the far-right column. Select it to display a menu with the following options:
    - View Details - opens the Job Session <session id> page that reports masking job details
    - Cancel Job - (available only while the job is running) opens the Cancel Job dialog. Select ‘Cancel’ to stop the masking job.

## Job Session Page

Each Job Session page reports details about a specific masking job. Masking jobs are identified by their assigned session id. The Job Session page provides the following sections:

- Page Header
- Summary
- Success
- Errors

## Page Header

Across the top of the Job Session <session id> page is the page’s header that provides the following info:

- Breadcrumbs: ‘Jobs > Job Session’. Select ‘Jobs’ to return to the Jobs page
- <session id>: The masking <session id>, which in in the form DM-<nnnnnnnnnn>, for example DM-0000000153
- Policy Name: The name of the policy that the masking job used
- Start Time (local machine) - date (MM/DD/YYYY), time (HH:MM AM/PM) that the masking job started running
- End Time: (local machine) - date (MM/DD/YYYY), time (HH:MM AM/PM) that the masking job completed
- Duration: The amount of processing time of the masking job
- Errors: The number of object records in which the masking job encountered errors

## Summary

When you open a Job Session <session id> page, its Summary section displays. This section lists each object that was processed for masking. Select the right-pointing arrow next to an object to display processing details:

- Loading Records: The number of object records that the job loaded to be masked
- Masking Records: The number of loaded object records that the job successfully masked. The detail provides both a count of masked record/loaded records, and a percent representation

## Success

The Success section displays processing detail about the successful masking. Select the section's right-pointing arrow to display the following processing detail about the successful masking:

- The total number of records masked (<n> records)
- The total number of object history tables deleted (<n> records), if any
- The total number of feed items deleted (<n> records), if any

## Errors

The Errors section displays the total number (n) of records that failed to be masked, due to processing errors encountered by the job. The section provides a table of errors that are grouped per error type. Each error type displays a sample of failed records (a maximum of 10 records). Error messages provide precise details, including problematic record IDs and offending fields. If the masking job fails, this section reports the failure reason. To support troubleshooting, the Errors section includes a link to the Guide to common errors.

#### See Also

- [Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")
- [Scheduled Masking Policies](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.")
- [Data Mask & Seed Home Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_home_tab.htm&release=264.0.0&type=5 "The Data Mask & Seed Home page provides descriptions of the application’s features and the UI utilities for beginning your work with the Data Mask & Seed application.")