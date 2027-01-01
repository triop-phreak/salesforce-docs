---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85139d14dd06725eda5d80799af469bf41031bf4ba94516621347a90350c210b
title: Manually Recalculate Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_manually_recalculate_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_recalculate_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f4b21c6a6caa11dfa0280581ff4b4f78be1db4d0815d57106232558cb6f74c
description: Rollups are calculated in batch jobs as part of the nightly build.
products:
  - Nonprofit
release: "264"
---
# Manually Recalculate Rollups

Rollups are calculated in batch jobs as part of the nightly build.

For information on the jobs, see [Default Batch Job Names and Classes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_edit_or_reschedule_scheduled_jobs.htm&release=264.0.0&type=5 "Find out more about editing or rescheduling NPSP scheduled jobs.").

But, if you need them updated sooner, you can manually recalculate the batches or recalculate an individual Account, Contact, Recurring Donation, or GAU's rollups.

To manually recalculate an individual Account, Contact, Recurring Donation, or GAU's rollups:

1. Go to the detail page for the record.
2. In the list of available buttons, click **Recalculate Rollups.**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see this button, your administrator may need to add it to the appropriate page layouts.
3. The recalculation process will run in the background and you may need to refresh the page after a few minutes to see the new rollup values.

For information on manually recalculating rollup batches, see [Run Rollup Donations Batch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_process_batch_jobs.htm&release=264.0.0&type=5 "NPSP includes scheduled batch jobs that are designed to calculate rollups and keep your data clean. Run any of these jobs manually if you need to perform these tasks before the next scheduled run of the batch job.").