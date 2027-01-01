---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eaaf02dac7b6c03f4ec1f0f31ab6316e99c2ee2097a86872d14402175ca3d11
title: Start the Schedule Jeopardy Management Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_start_the_schedule_jeopardy_management_job_238795.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_start_the_schedule_jeopardy_management_job_238795.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9cdaeed5c1889bdadb052a48c98ce2c59fbece09c7652c3cccfd13e0409189b
description: Before Order Management checks whether items or orders are in jeopardy, you must go to the XOM Admin Panel, and click the Start button next to SCHEDULE JEOPARDY MANAGEMENT JOB.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Start the Schedule Jeopardy Management Job

Before Order Management checks whether items or orders are in jeopardy, you must go to the XOM Admin Panel, and click the **Start** button next to SCHEDULE JEOPARDY MANAGEMENT JOB.

Before You Begin

- If you haven't already done so, then enable the **SchedulerEnabled** custom setting. (If you're not sure whether you've enabled this setting, then start the job as described on this page. If there's no error, then the job is running.)
- Optional: Set the **SchedulerJobTimeIntervalMins** custom setting to a setting of your choice. Doing so sets the time that passes before OM checks again for jeopardy.

Order Management checks the dates for orders and order items, so that it can let you know whether those things are in jeopardy of being late. But first, you have to start the job that does the checking.

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
    
    ![The Vlocity XOM Administration panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__xom__admin__230__plus.png)
4. Click **Start** next to SCHEDULE JEOPARDY MANAGEMENT JOB.