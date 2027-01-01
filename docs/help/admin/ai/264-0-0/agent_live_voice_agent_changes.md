---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c14676ea28f614a8eaf50c68bd525b152eb0ab7f02622f18a4146a83e9b98e2
title: Update a Live Voice Agent Safely
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_live_voice_agent_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53c120e3e63a0d7758da252604b27713b84bce8695ee7338617125188dfa074f
description: Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Update a Live Voice Agent Safely

Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

## What Changes When

Not every change takes effect at the same moment. Use this table to decide which changes need extra care.

  
| Change | When It Takes Effect | Affects Calls Already in Progress? |
| --- | --- | --- |
| Activate a new agent version | For new sessions, typically under a minute. Timing can vary by environment and scale. | No. A session stays on the version it started with. |
| Roll back to an earlier agent version | Same timing as activation. | No. A session stays on the version it started with. |
| Deploy a change to an Apex class | At deploy, for every agent version. It doesn't wait for activation. | Yes. |
| Deploy a change to a flow | At deploy, for every agent version. A flow saved as a draft doesn't go live. | Yes. |
| Deploy a new agent version without activating it | Not live. The new version is created as inactive. | No. |

For the steps, see [Deploy Changes to a Live Voice Agent in Order](https://help.salesforce.com/s/articleView?id=ai.agent_update_live_voice_agent.htm&release=264.0.0&type=5 "Deploy Apex classes, flows, and a new agent version in the right order so calls in progress keep working.").

## Why Voice Agents Need Extra Care

A voice call can last several minutes, and a caller can't wait while the agent fails to answer. During a deploy, calls that started before your change keep running. So an old version and a new version can both be in use for a short time, and both keep working with the Apex classes and flows as they exist right now.

Make every change so that the version that's currently live keeps working until the last call on it ends. The longest call you expect sets the minimum wait before you make a change the old version can't handle. For the decisions to settle before you build, see [Prepare to Build a Voice Agent](https://help.salesforce.com/s/articleView?id=ai.agent_plan_voice_agent.htm&release=264.0.0&type=5 "Settle a few decisions before you build, including how calls reach your agent, which use cases to start with, and how you handle data and escalation."). For the steps to follow, see [Deploy Changes to a Live Voice Agent in Order](https://help.salesforce.com/s/articleView?id=ai.agent_update_live_voice_agent.htm&release=264.0.0&type=5 "Deploy Apex classes, flows, and a new agent version in the right order so calls in progress keep working.").

## Why Required Inputs Are Risky

Making an input required on an Apex action that the live version uses breaks any version that doesn't send the input, as soon as you deploy. When an action fails because a required input is missing, the agent tries once more and then follows your agent's normal escalation or transfer path. Make sure that path works. To add a required input safely, see [Add a Required Input to a Live Voice Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_add_required_input_voice.htm&release=264.0.0&type=5 "Make an input required in stages so older agent versions and calls in progress keep working.").

## How Rollback Works

Rolling back means activating the earlier version. Calls in progress aren't affected, and new sessions return to the earlier version within about the same time as an activation. Rehearse the rollback in a sandbox before you need it. For more on agent versions, see [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5 "Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.").

Rolling back a flow means activating its earlier flow version. You don't need to reactivate the agent.

A rollback can't fix a change that already broke the live version. For example, if you added a required input to an Apex class, restore the class itself.

## Test Coverage and Limitations

The behavior in this topic comes from testing in a sandbox with one agent and one caller on Enhanced Chat v2 (ECv2). Before you apply it to production, test with your own traffic, because call length, call volume, and your deployment tooling can change what you see. The tests didn't cover:

- Phone calls over the public switched telephone network (PSTN) and Session Initiation Protocol (SIP) behavior
- More than one agent or caller at a time, or high call volumes
- Deploying through a release-management tool