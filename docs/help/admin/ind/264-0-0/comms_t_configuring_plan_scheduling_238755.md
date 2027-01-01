---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db759a479e93cf28c1432f2034d3bd3c837b0b7961183e17394d8299dab71feb
title: Configuring Plan Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_plan_scheduling_238755.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_scheduling_238755.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0b307774032d3bdda6a4ff611304a7a6f63f9513609b7e0ea78fb9088c8ac5a
description: In Order Management Standard jeopardy management, you can access the configuration for plan scheduling in Custom Settings > XOM Setup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configuring Plan Scheduling

In Order Management Standard jeopardy management, you can access the configuration for plan scheduling in Custom Settings > XOM Setup.

You can edit the following settings:

- SchedulerEnabled: Enables or disables scheduling (true/false). The default is false. When disabled, Start Date and Due Date are not calculated.
- SchedulerJobBatchSize: Batch size, or number of plans to reschedule, of the scheduler job. The default is 10.
- SchedulerJobTimeIntervalMins:  The time interval between job runs. The default is one day (1440 mins).
- SchedulerJobPlanExpirationIntervalDays: The number of days after plan creation when the job stops to pick up the plan for re-scheduling. The default is 365 days. Plans created more than one year ago are not processed by the jeopardy management scheduler batch job.
- SchedulerJobSendStatusEmailEnabled: Sends Batch Job Status email with run results. The default is False.

- **[Configuring Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_batch_jobs_238773.htm&release=264.0.0&type=5)**  
    Batch Job periodically recalculates Due Dates for plans with overdue Orchestration Items. You can set the period for job runs in Custom Settings > XOM Setup > SchedulerJobTimeIntervalMins. The default Job is scheduled by the XOMPostInstall procedure, such as package install or upgrade, and is triggered daily at midnight by default.