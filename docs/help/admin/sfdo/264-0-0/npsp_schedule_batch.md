---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9b6cdb1bb9a58099f4dad48731bfd8467e9305d20f7cd24961e7c5beac3fb1
title: Schedule a Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_schedule_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_schedule_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db41d04f8bdd7240a905a85a6bcf9250d3eb088d3208b8e2833382ab49777a78
description: Now that you'll be regularly uploading files, you don't want to worry about manually processing them. This is really useful for cases like the upcoming event signup example, where you have signups coming in at different times, and you want to regularly upload the new signups.
products:
  - Nonprofit
release: "264"
---
# Schedule a Batch

Now that you'll be regularly uploading files, you don't want to worry about manually processing them. This is really useful for cases like the upcoming event signup example, where you have signups coming in at different times, and you want to regularly upload the new signups.

You can automatically process an NPSP Data Import Batch using a scheduled job. The batch will be processed each day based on the schedule outlined for the scheduled job. After the batch processes, the date and time as well as the results of the batch process, are recorded on the NPSP Data Import Batch record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note It's important to keep in mind that all batches that are scheduled will run at the same time (as part of one batch job)

1. In the App Launcher, click **NPSP Data Import Batches**.
2. Find your batch and click on the Batch Name.
3. On the detail page, click **Edit**.
4. Select the **Process Using Scheduled Job** checkbox.
    
    ![Process Using Scheduled Job checkbox on an NPSP Data Import Batch](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/scheduled_job_checkbox.png)
5. Click **Save**. The batch will be processed based on the scheduled job time for the **NPSP 09 - Data Import Batch Processing** job. To find out what time that job will run, go to Setup and search for Scheduled Jobs. For information on changing the scheduled job time, see [Edit or Reschedule NPSP Scheduled Jobs](https://help.salesforce.com/s/articleView?id=sfdo.npsp_edit_or_reschedule_scheduled_jobs.htm&release=264.0.0&type=5 "Find out more about editing or rescheduling NPSP scheduled jobs.").

After the job runs and the records for this batch are processed, the Last Processed On field is updated with the date and time. The Records Successfully Processed and Records Failed fields are also updated accordingly.

![An NPSP Data Import Batch record showing when the batch was last processed, how many records were successfully processed and how many failed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/processed_batch.png)

**Recommendations:**

- If you'd like to be notified of the results of the processed batch, create a [workflow rule](https://help.salesforce.com/articleview?id=workflow_rules_new.htm) or [process](https://help.salesforce.com/articleview?id=process_create.htm) with an email template based on an update to the Last Run field. That way, you can easily identify and fix any failures.
- If you want a quick way to isolate records that failed for that processed batch, clone the "Failed Data Imports" list view on the NPSP Data Import object and add a filter for NPSP Data Import Batch equal to Batch Name.