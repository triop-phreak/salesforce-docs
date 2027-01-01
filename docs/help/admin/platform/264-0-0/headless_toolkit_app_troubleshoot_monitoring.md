---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c920d306b942617f2b1f0a47c5d433074f0def6b1ce088b7d63c3fafb83b22e1
title: Troubleshoot Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_troubleshoot_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshoot_monitoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd8897dafcfaeb36e94f3258010cd8001b86ff81b5b58f409f377f3ffaf0ae76
description: Fix common problems with monitoring third-party agent activity with Agent Tracing (Beta) in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Troubleshoot Monitoring

Fix common problems with monitoring third-party agent activity with Agent Tracing (Beta) in the Headless Toolkit App.

## You See Agents in Agent Tracing (Beta) That You Didn't Register

**Cause:** Agent Tracing (Beta) shows Agentforce agent activity too, and Agentforce agents are first-party agents. You can't register them in the Headless Toolkit App.

**Resolution:** Check the agent's name. If it's an Agentforce agent, no action is needed. If it's a third-party agent you don't recognize, check whether another admin registered it. From **Secure**, select **Agent Identity**.

## You Don't See Your Agent in Agent Tracing (Beta)

**Cause:** The feature might not be turned on, or trace data hasn't arrived yet. Data can take up to 30 minutes to appear.

**Resolution:** Open **Agent Tracing (Beta)** and make sure the feature is turned on. Then check Data Cloud for trace data from your agent.

## You Can't Find One Agent's Traces

**Cause:** The trace is outside the selected **Timeframe**, the default filters hide it, or its data hasn't arrived yet. By default, **Agent Type** is set to **Headless - User-Agents** and **Status** is set to **Error**. Data can take up to 30 minutes to appear.

**Resolution:** Check where the agent trace data is being saved in Data Cloud.

## A Blocked Request Appears as an Error

**Cause:** The agent is missing a required permission for its task.

**Resolution:** Check the permissions assigned to the agent and compare them with the permissions the failed step needs.

## The Error Rate Rises

**Cause:** A configuration change affected several agents.

**Resolution:** Review the agents and their permissions for changes.