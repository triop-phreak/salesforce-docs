---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbf0062e8ce95d9d6d493acff4d3a4a623a989aa2294a890c4356a3c860b7ab5
title: Improve Recurring Donations Batch Processing Speed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/improve_recurring_donations_batch_processing_speed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.improve_recurring_donations_batch_processing_speed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 741e16fcdb896a6d5ad5ee700d1e115be0c61f7a51b3a31e1aad55b216dbfe77
description: Reduce batch processing time by excluding closed Recurring Donations.
products:
  - Nonprofit
release: "264"
---
# Improve Recurring Donations Batch Processing Speed

Reduce batch processing time by excluding closed Recurring Donations.

To decrease the number of donations included in the Recurring Donations batch job, turn on the **Exclude Closed Recurring Donations** setting. This excludes closed Recurring Donations from the Recurring Donation Opportunity batch job. To turn on the setting:

1. Go to Setup.
2. In the Quick Find box, enter Custom Settings, then click **Custom Settings**.
3. Next to **Recurring Donations Settings**, click **Manage**.
4. Click **Edit**.
5. To turn on the setting, select **Exclude Closed Recurring Donations**.
6. Save your settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Learn more about running the Recurring Donations batch job in [Manually Process Batch Jobs](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_process_batch_jobs.htm&release=264.0.0&type=5 "NPSP includes scheduled batch jobs that are designed to calculate rollups and keep your data clean. Run any of these jobs manually if you need to perform these tasks before the next scheduled run of the batch job.").