---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddd5af57fc0bae0b7041978ffb72263ec15412b0d4b4ba08ded9269fe508036d
title: Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_stage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f54a92e4df09e1cd67a2419fde8414896b453474dbd5a9c74f2122530eeb4e22
description: Run eligible tasks on demand to meet regulatory and customer deadlines or handle work outside the standard process flow. Reduce cycle times by completing future tasks concurrently. Control when a step runs by adding inline conditions directly to the step definition.
products:
  - Cross Cloud
release: "264"
---
# Stage Management

Run eligible tasks on demand to meet regulatory and customer deadlines or handle work outside the standard process flow. Reduce cycle times by completing future tasks concurrently. Control when a step runs by adding inline conditions directly to the step definition.

- **[Run Tasks on Demand to Meet Regulatory and Customer Deadlines](https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management_on_demand_tasks.htm&release=264.0.0&type=5)**  
    With on-demand task execution in Stage Management, you select one or more eligible tasks for the record's current stage, log a reason and comments, and run the tasks immediately. While most business processes are planned, you can run a task on the spot to handle nuanced scenarios that fall outside your planned process. On-demand execution helps you meet a regulatory requirement, handle a customer request, or correct an error outside the standard flow. On-demand tasks run one time, and Stage Management tracks every execution on the stage transition record. This includes who ran it, which task, why, and when.
- **[Reduce Cycle Times by Completing Future Tasks Concurrently](https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management_runnow.htm&release=264.0.0&type=5)**  
    You can pull a planned step forward and complete it early to keep work moving. Previously, you had to wait for the planned stage or work outside the plan to get ahead. Working on tasks in parallel can help shorten cycle times in processes, such as origination and underwriting.
- **[Control When a Step Runs with Inline Conditions](https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management_step_inline_conditions.htm&release=264.0.0&type=5)**  
    Define when a step runs by adding conditions directly to the step definition, which makes it easier to configure and scale your stage definitions. If the conditions are met, the step runs. If they aren't met, Stage Management skips the step.