---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 308ff5b09a9f38eb3436b8d3cc3bbedb5d5ed79f6e78156bbfeff700630eefdd
title: Why are my data sync and recipe runs getting canceled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_troubleshoot_cascade.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_cascade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7c3c617ad95efa93ac7e077c5e281422385084750d5b98925d02cd5f63931b0
description: Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why are my data sync and recipe runs getting canceled?

Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.

Unless you enable priority scheduling, CRM Analytics data sync and recipe jobs use asynchronous processing. Requests are processed in a first-in, first-out order as server resources become available. The process prioritizes synchronous over asynchronous requests, so asynchronous jobs sometimes pause as server resources reprioritize them. This behavior means that recipe, dataflow, and data sync jobs have no expectations for queue or processing time and no SLA for completion.

The CRM Analytics scheduler allows any job to be simultaneously running and queued. When an earlier request is queued for a job, attempting to run that job results in the scheduling system canceling the new job request.

CRM Analytics recipes and dataflows have a concurrency limit. If two recipes perform a write operation on a dataset, they don’t run concurrently—one runs, and the other is queued. A sandbox environment is limited to a concurrency of 1, and no more than three data sync jobs can run at the same time.

A delayed job run pushes back all other queued jobs of the same type. This behavior results in a cascade of delays that eventually leads to cancellation messages. When viewing or exploring your data, you might notice your data is stale.

To avoid this issue:

- Schedule your recipe and data sync jobs with plenty of time between runs to allow for potential delays.
- Periodically review your job runs to see how long an average job takes, and update the schedule to allow for possible delays.
- Split large data sync jobs into smaller ones using additional remote or local connections to the same data source. You can set more-frequent sync schedules for smaller groups of objects that require regular updates and infrequent sync schedules for less-updated objects.
- Enable priority scheduling to automatically queue shorter or smaller runs before longer or larger ones.

#### See Also

- [Set Dataflow Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_notifications.htm&release=264.0.0&type=5 "Set dataflow notifications to receive an email notification when a dataflow job finishes. You can be notified only when there are warnings, only when the dataflow fails, or every time the dataflow finishes. You can also set an elapsed time notification to notify you when a dataflow is still running after a specified length of time.")
- [Why are my data sync and recipe runs getting canceled?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_cascade.htm&release=264.0.0&type=5 "Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.")