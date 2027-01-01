---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3df028da3e1e623c665f4445e1fa6a9fe3670f6589fb2b34f9b1b06476ffc949
title: Review an Agent Version's Draft History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_versions_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_versions_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a864bd2d8a60f3eef6a0b248d97b1185f8ee56e2574e94448d20392862abddea
description: When you save an agent version, it’s saved as a draft of the agent version. See when each draft was saved and who made the edits on the version’s Draft History panel. You can also compare the current agent version line-by-line with a saved draft, restore specific changes, or restore the entire saved draft.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Review an Agent Version's Draft History

When you save an agent version, it’s saved as a draft of the agent version. See when each draft was saved and who made the edits on the version’s Draft History panel. You can also compare the current agent version line-by-line with a saved draft, restore specific changes, or restore the entire saved draft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To review agent version history: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

1. From the App Launcher, enter Agent, and then select **Agentforce Studio**.
2. On the Agents tab, click the name of your agent.
3. From the header in Agentforce Builder, select a version of your agent.
4. To open the version’s Draft History panel, click ![Agentforce Builder menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_builder_menu_icon.png) and then select **View Draft History**.
5. To view a saved draft in Canvas or Script view, click its entry in the Draft History panel.
    1. To compare the saved draft with the current agent version, click **Show Changes**.
    2. To restore selected changes from the saved draft, click **Select Changes to Restore**. In Canvas or Script view, accept or decline specific changes, and then click **Save**.
    3. To restore the entire saved draft, click **Restore Saved Draft**.
        
        The current agent version is replaced with the Agent Script from the saved draft, and unsaved changes are lost. The restored draft appears as a new entry in the Draft History panel. Previously saved drafts remain in the panel.