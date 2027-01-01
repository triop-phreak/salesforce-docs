---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afd3dbc0b3b7095e9268510e5203873182b0c8dfba0ed31ef67ecb8579547487
title: Reusable Skills in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-manage-experience/agentforce-coworker-skills.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f20b785e79b6d2c677550d52a869bf8bf95b2a5927c1f68549f77ebeb93d8dc
products:
  - Agentforce
---
# Reusable Skills in Agentforce Coworker

A skill is a reusable workflow for a task you repeat. Each time Agentforce Coworker runs a skill, it can use tools to complete the task, such as creating a record, sending email, or posting to Slack.

| REQUIRED EDITIONS AND PERMISSIONS  |                                                                                                             |
| :--------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| Available in:                      | Lightning Experience in Enterprise, Performance, and Unlimited Editions with the Einstein for Sales add-on. |
| To use Agentforce Coworker:        | Agentforce Coworker User Permission Set Group                                                               |
| To create and run your own skills: | Create AI Skills User Permission Set (included in Agentforce Coworker User Permission Set)                  |

## Create a Skill

See [Create a Skill from Agentforce Coworker](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_coworker.htm&type=5).

## Examples

When you create a skill, you name it and describe it once. After you save it, select that skill under **My Skills** and Agentforce Coworker runs the same task again.

- You type: "Summarize my open opportunities and post the summary in Slack." Later, under Skills in your side panel, you select **Pipeline check**, and Agentforce Coworker posts the summary.
- You type: "When I name an account, draft a follow-up email from the latest activity." Later, you tell Agentforce Coworker to use your **Account follow-up** skill, name the account, and Agentforce Coworker drafts the email.
- You type: "Find cases open for more than seven days and create a task for each one." Later, you type **Stale cases** into Agentforce Coworker and it creates the tasks.
