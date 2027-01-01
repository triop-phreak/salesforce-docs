---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41f654fac38fab68d5e86357f6bfe5f7f1acf6a5df33e9aa7fc40032814f761f
title: Standard Agent Subagents and Actions for Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_agentforce_standard_agent_topics_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_agentforce_standard_agent_topics_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fbd5b375beee154b42832c19bf1650913360574f7ca904a84c8d692e6c19bb5
description: Learn how agent subagents and actions work for Scheduler.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Standard Agent Subagents and Actions for Scheduler

Learn how agent subagents and actions work for Scheduler.

Before setting up subagents and actions for Scheduler, learn about Salesforce [subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_parent.htm&language=en_US) and [actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US). Then, learn what the subagents and actions mean for Scheduler.

You can add any of the subagents from the Asset Library. See [Add an Action to a Subagent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&language=en_US) . Review the Scheduler subagents and add the ones that you want to use.

## Standard Scheduler Subagents

 
| subagent | Description |
| --- | --- |
| Appointment Management for Scheduler | Allows users to book, modify, or cancel appointments using Salesforce Scheduler. The agent asks questions to collect the required information to manage their appointments. |

## Standard Scheduler Actions

 
| Action | Description |
| --- | --- |
| Collect Appointment Details for Scheduler | Collects the details required to book an appointment. For example, the date of appointment, appointment topic, and so on. |
| Get Appointment Time Slots for Scheduler | Gets the available slots for the appointment for the requested appointment date. |
| Create and Schedule Appointment for Scheduler | Creates and schedules appointments. Recognizes a variety of requests, such as “schedule an appointment”, “book a meeting”, “arrange a consultation”, or “meet with someone”. |
| Cancel Service Appointment for Scheduler | Cancels the specified service appointment. |
| Get Appointment Details for Scheduler | Retrieves the details of an existing service appointment for a verified customer. These details can be used to modify or cancel an appointment. |
| List Appointments for Scheduler | Get a list of service appointments for a specific date for a verified customer. |