---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01fd189ba10fefd5ea08f0747c440b4ebc07f4a1d3f789b6bf965482a22fee7f
title: Compare Agent Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_versions_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_versions_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a764b6bf07e8a085d0ad4db0ddbd17233d721a9c476b438bc7ecd2d68d2d5847
description: Compare multiple versions of an agent and copy improvements from one agent version to another. You can accept or decline changes individually or all at once.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Compare Agent Versions

Compare multiple versions of an agent and copy improvements from one agent version to another. You can accept or decline changes individually or all at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To compare and merge agent versions: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

1. From the App Launcher, enter Agent, and then select **Agentforce Studio**.
2. On the Agents tab, click the name of your agent.
3. From the header in Agentforce Builder, select a version of your agent. Then click ![menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_builder_menu_icon.png) and select **Compare Versions**.
4. From the Compare with field, select the version that you want to compare the current version with.
5. To apply a change from the selected version to the current one, accept or decline changes individually or all at once.

#### See Also

- [Review an Agent Version's Draft History](https://help.salesforce.com/s/articleView?id=ai.agent_versions_history.htm&release=264.0.0&type=5 "When you save an agent version, it’s saved as a draft of the agent version. See when each draft was saved and who made the edits on the version’s Draft History panel. You can also compare the current agent version line-by-line with a saved draft, restore specific changes, or restore the entire saved draft.")