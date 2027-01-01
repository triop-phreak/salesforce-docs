---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 491aa28540ce914eab3b814b5a1d1942b90ad24f97b0306b79c56c3da33158b5
title: Configuring Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_batch_jobs_238773.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_batch_jobs_238773.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3a7e55aea198703a9c8b494efc542082a7ec1c13cfda3551eeef289862b0f7
description: Batch Job periodically recalculates Due Dates for plans with overdue Orchestration Items. You can set the period for job runs in Custom Settings > XOM Setup > SchedulerJobTimeIntervalMins. The default Job is scheduled by the XOMPostInstall procedure, such as package install or upgrade, and is triggered daily at midnight by default.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configuring Batch Jobs

Batch Job periodically recalculates Due Dates for plans with overdue Orchestration Items. You can set the period for job runs in Custom Settings > XOM Setup > SchedulerJobTimeIntervalMins. The default Job is scheduled by the XOMPostInstall procedure, such as package install or upgrade, and is triggered daily at midnight by default.

If SchedulerJobTimeIntervalMins is changed, then Batch Job must be re-scheduled manually through the Vlocity XOM Administration tab > SCHEDULE JEOPARDY MANAGEMENT JOB.

You can see scheduled jobs from the All Scheduled Jobs. To access this page:

1. Click **Settings**.
2. In the Quick Find / Search box, type **Scheduled Jobs**.
3. From the search results, click **Scheduled Jobs**.