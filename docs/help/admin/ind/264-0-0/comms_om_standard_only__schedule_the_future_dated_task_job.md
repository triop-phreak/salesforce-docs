---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce383b58b8df6640f6e09b3112c755d6497ebacf45cfb722787377b13974d34c
title: "OM Standard Only: Schedule the Future-Dated Task Job"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_om_standard_only__schedule_the_future_dated_task_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__schedule_the_future_dated_task_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6499e097c6f599df1e7d5b58fcc4a4e48795fb17d8494e433d2e91d3d963c482
description: Order Management allows you to set a time in the future when OM will process an orchestration item (for example, the beginning of the next month). Before you can do so, you have to start (or schedule) the job that looks for those future-dated items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard Only: Schedule the Future-Dated Task Job

Order Management allows you to set a time in the future when OM will process an orchestration item (for example, the beginning of the next month). Before you can do so, you have to start (or schedule) the job that looks for those future-dated items.

Before You Begin

Before you schedule this job, enable the **OrchFutureDatedItemsJobsEnabled** custom setting. If you haven't enabled that setting, then you'll get an error when you follow the steps on this page.

To schedule the Future-Dated Task job, follow these steps:

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
4. Click the **Start** button to the right of **SCHEDULE FUTURE-DATED TASKS JOB**.

A notice appears at the top of the screen to let you know that the job has been scheduled. Any orchestration item definitions that have a scheduled time to be processed are picked up by the job and will be processed at the specified time and date.