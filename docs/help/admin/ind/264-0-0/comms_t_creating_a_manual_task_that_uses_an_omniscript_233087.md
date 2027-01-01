---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc69428894942bc8dda8bc510baea92eb61037011f0ff1460415f812783fd1d5
title: Creating a Manual Task that Uses an OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_a_manual_task_that_uses_an_omniscript_233087.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_manual_task_that_uses_an_omniscript_233087.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4884eed163e79488167dbabbe03c1e88466cd6e32098d5d42b246320b2554902
description: A manual task can launch an OmniScript via an OmniScript URL.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating a Manual Task that Uses an OmniScript

A manual task can launch an OmniScript via an OmniScript URL.

1. Open the orchestration plan to which you want to add the manual task.
2. In the **Orchestration Item Definitions** section, click the **New Orchestration Items Definition** button.
3. From the **Record type of new record** picklist, select **Manual Task**.
4. In the Orchestration Item Definition Name field, enter the name of the manual task.
5. From the **Manual Queue** picklist, select a manual queue.
6. In the **Custom Task Execution URL** field, paste the launch URL for your OmniScript. See [Obtain an OmniScript URLObtaining an OmniScript URL](https://help.salesforce.com/s/articleView?id=ind.comms_t_obtaining_an_omniscript_url_233123.htm&release=264.0.0&type=5 "After you have created and activated an OmniScript, you must obtain the OmniScript launch URL to invoke the OmniScript in a manual task.") for more details.
7. Click **Save**.