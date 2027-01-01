---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17b64feb214f3debfffd0daf6f61bb2001cf9f407ced8888d9fd271e98c8684d
title: Ensure AI Agent Tasks Are Ready Before Publishing in Agentforce Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_ai_agent_plan_requirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_ai_agent_plan_requirement.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c0e41f06b44c14183370236ea7d8251a812afe2b7b7d5b48b329a8e18da66d3
description: Before you publish a blueprint that includes AI agent tasks, Agentforce Operations now verifies that every AI agent task has a saved plan. If a task is missing a plan, a warning appears on the task. You can't publish the blueprint until all AI agent tasks have plans.
products:
  - Cross Cloud
release: "262"
---
# Ensure AI Agent Tasks Are Ready Before Publishing in Agentforce Operations

Before you publish a blueprint that includes AI agent tasks, Agentforce Operations now verifies that every AI agent task has a saved plan. If a task is missing a plan, a warning appears on the task. You can't publish the blueprint until all AI agent tasks have plans.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

**Why:** AI agents follow a saved plan every time a task runs. Without a plan, the agent can't complete the task reliably. This check makes sure that every AI agent task in a blueprint is ready before it goes live.

**How:** To generate a plan, open the AI agent task in the blueprint editor and run a test from the **Test** tab. The plan appears in the AI Agent Activity area of the Test tab after the test completes. Review the plan and, if the results look correct, save it. You can also generate a plan by running a workflow from the draft blueprint. Once all AI agent tasks have saved plans, you can publish the blueprint.