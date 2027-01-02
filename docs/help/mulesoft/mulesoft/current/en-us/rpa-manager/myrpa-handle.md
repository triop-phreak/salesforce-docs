---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a86cd85d269686f238ef61632268a68a463e4d7f52fe4a1ab50e524658853d5
title: Handling User Tasks
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/myrpa-handle.md
canonical_url: https://docs.mulesoft.com/rpa-manager/myrpa-handle
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 205805af195e977a59e6298f3f173fe201fbd5ebce2af1491f7336f49e7e490a
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Handling User Tasks

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

User tasks are elements of a process model, which cannot be processed fully automatically by a bot,
instead requiring the support of a human.

Examples of such tasks include the input of data that could not be read automatically, or decisions
that must be reviewed by humans for legal reasons.

If, during execution of a process, the bot comes across a user task, it shows the task to all
assigned users. As soon as an employee has completed processing the user task, the bot resumes its
work automatically with the next process step.

## Before You Begin

- User tasks are configured in RPA Builder and show up during execution of the process.

- The user assignment is done while the user creates the process run configuration.

## Claim a User Tasks

Claim a user task to reserve processing of the user task for yourself. The user task is then moved
to your personal task list in the **My User Tasks** view.

1.  In the **Team Tasks** view of the **My RPA** module, click **Claim Task** in the row of the task
    you want to process.

## Process a User Task

Open a user task and review or change its data to continue the process. After you complete the task,
the bot carries on.

1.  In the **My User Tasks** view of the **My RPA** module, click **Open Task** in the row of the
    task you want to process.

2.  Review the data.

3.  Input or change data if necessary.

4.  Click **Finish**.
