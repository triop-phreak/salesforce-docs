---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7afca994e6ba8833153208fa6ba4b50513285729da8171e4fb465ab4fbac6d29
title: Enable Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_coworker.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_coworker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bed7f568a5368aa33ba7a300af596be9b62dd2604689bea5c53174a2b270efd
description: Give your users access to Agentforce Coworker by assigning the right permission sets and turning on the feature.
products:
  - Revenue Cloud
release: "264"
---
# Enable Agentforce Coworker

Give your users access to Agentforce Coworker by assigning the right permission sets and turning on the feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Lightning experience with the Revenue Cloud Advanced license with the Agentic Enterprise Search Add-on, Agentforce Coworker, and Agentforce Coworker Setup.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Users**.
2. Select the user that needs Agentforce Coworker access.
3. Edit the user's permission set assignments and assign the Agentforce Coworker Admin and Agentforce Coworker User permission sets.
4. From Setup, in the Quick Find box, find and select **Get Started with Agentforce Coworker.**
5. Turn on **Agentforce Coworker**, and [follow the guide to complete setup.](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html)
6. Add a skill to Agentforce Coworker by entering a prompt that tells it when to hand off a request to another agent. For example: 'Whenever a user asks anything about the insights on a quote or a recommendation, always pass the query to the Revenue Insight Agent.'