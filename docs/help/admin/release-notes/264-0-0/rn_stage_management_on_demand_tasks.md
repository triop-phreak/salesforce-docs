---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6097dd721e4aa27488a23bdfa9b8d0a1fe5c2602fe785390c41e1273d512a559
title: Run Tasks on Demand to Meet Regulatory and Customer Deadlines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_stage_management_on_demand_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management_on_demand_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69db717d35833779d964fd2ee16523105a09c1d3cb9e2a469c0a5e25688b8df8
description: With on-demand task execution in Stage Management, you select one or more eligible tasks for the record's current stage, log a reason and comments, and run the tasks immediately. While most business processes are planned, you can run a task on the spot to handle nuanced scenarios that fall outside your planned process. On-demand execution helps you meet a regulatory requirement, handle a customer request, or correct an error outside the standard flow. On-demand tasks run one time, and Stage Management tracks every execution on the stage transition record. This includes who ran it, which task, why, and when.
products:
  - Cross Cloud
release: "264"
---
# Run Tasks on Demand to Meet Regulatory and Customer Deadlines

With on-demand task execution in Stage Management, you select one or more eligible tasks for the record's current stage, log a reason and comments, and run the tasks immediately. While most business processes are planned, you can run a task on the spot to handle nuanced scenarios that fall outside your planned process. On-demand execution helps you meet a regulatory requirement, handle a customer request, or correct an error outside the standard flow. On-demand tasks run one time, and Stage Management tracks every execution on the stage transition record. This includes who ran it, which task, why, and when.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Stage Management.

**Who:** To run on-demand tasks, you need the Stage Management On-demand User permission set. To mark step definitions as eligible for on-demand execution and manage the list of on-demand reasons, you need the Stage Management Design User permission set.

**How:** Mark a step definition as on-demand eligible in the Stage Management builder, and define the reasons users can select from, such as Regulatory Requirement, Customer Request, or Error Correction. With the Stage Management On-Demand User permission, you select one or more eligible tasks, enter a reason, add optional comments, and run the tasks immediately.

#### See Also

- [_Salesforce Help_: Add an On-Demand Step Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_add_on_demand_step.htm&type=5&language=en_US)