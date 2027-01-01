---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3747cbff5031af6bfb09ef1c964a542c8779604f83188a94ecafa695eac5e8d5
title: Configure the Search the Web Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_configure_web_search_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_configure_web_search_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46d4117b71744eeb5ddc2da2d03d12a715cd3c5bc7ff6924e2128f58d47e6189
description: Customize your Search the Web agent action, part of the General Web Search subagent, by setting the search provider, specifying allowed domains, and excluding unwanted domains to control web search results and retrieve information from trusted sources.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure the Search the Web Agent Action

Customize your Search the Web agent action, part of the General Web Search subagent, by setting the search provider, specifying allowed domains, and excluding unwanted domains to control web search results and retrieve information from trusted sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d164260e80">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164260e83">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164260e80 ">To build and manage Employee agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d164260e83 ">
              <p>Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note When you add the Search the Web agent action, Salesforce returns publicly available search results from external sources in agent responses. Salesforce doesn't review or verify this content. Results can include inaccurate or objectionable information. Use of web search is subject to the applicable Salesforce terms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The Search the Web agent action isn't supported in Government Cloud.

Before you begin, make sure that the Search the Web action is added to the agent. Turn on Einstein in Einstein Setup. If using the OpenAI provider, turn on OpenAI Models in Einstein Setup.

#### See Also

- [Use Web Search](https://help.salesforce.com/s/articleView?id=ai.data_library_web_search.htm&language=en_US)

## Configure the Search the Web Action in Agentforce Builder

Configure your Search the Web action by setting the search provider, specifying allowed domains, and excluding unwanted domains. If you don't specify a provider, the action uses You.com as the default.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important To make changes to your agent, it must be in a draft state. If your agent is committed, [create a draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note You can also configure these settings in Script view.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important If you configured the Search the Web agent action before Salesforce introduced the selection list for search providers, the list doesn't appear in the existing configuration. In this case, [deactivate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users."), remove the existing Search the Web action, [add a fresh copy of the action from the asset library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&type=5&language=en_US), and then [activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.") again.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip Search the Web rate limits: Shared across all providers: 2,500 queries/hour per org (up to 10,000 via support). OpenAI only: 500 requests/min/org via LLM Gateway.

1. From the App Launcher, enter Agent, and select **Agentforce Studio**, and then click **Agents**.
2. Select the agent that you use for web search. If you don't have a web search agent, click **New Agent** and [create one](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5&language=en_US).
3. In the Explorer panel (1), expand **Subagents** (2) and select the **General Web Search** (3) subagent.
4. Under Actions Available For Reasoning, expand **Search The Web** (4).
5. Next to the Search Provider input, click the value dropdown (5), and then select **Create a variable** (6).
    
    To enter a provider directly instead of using a variable, if the value shows Agent Populated, select Remove variable. Click the value again, select Empty String, and then enter the provider name.
    
    ![Agentforce Builder showing the General Web Search subagent with Search the Web action expanded and Search Provider input highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_web_search_provider_create_variable.png)
    
    The Create Custom Variable dialog opens.
6. In the Create Custom Variable dialog, enter a name for the variable and [configure the variable's settings](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables_create.htm&release=264.0.0&type=5 "Use variables to store and reuse values in your agent’s reasoning and control how an agent makes decisions. For example, when you assign a variable to an action input, your agent can use only the assigned variable to fill the value of the input.").
7. In the **Default Value** field, enter one of the supported search providers: BrightData, OpenAI, or you.com.
    
    Provider names aren't case sensitive. For example, you can enter OpenAI, openai, or OPENAI. If you don't specify a provider, the action uses You.com by default.
    
    ![Create Custom Variable dialog showing the Search Provider variable with Default Value field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_web_search_provider.png)
8. Click **Create**.
9. Save your changes.
10. **To set allowed domains:** Next to the Allowed Domains input, click the value dropdown, and follow the prior steps to add the allowed domains as a custom variable. Enter up to 10 allowed domains as a comma-separated list. For example: `salesforce.com, example.org`.
    
    Allowed domains determine which websites the Search the Web action can return results from. Enter domains without `http://`, `https://`, or `www`. The action accepts these prefixes, but they aren't required.
11. **To set excluded domains:** Next to the Excluded Domains input, click the value dropdown, and follow the prior steps to add the excluded domains as a custom variable. Enter up to 10 excluded domains as a comma-separated list. For example: `reddit.com, quora.com`.
    
    Excluded domains determine which websites the Search the Web action leaves out of results. Enter domains without `http://`, `https://`, or `www`. The action accepts these prefixes, but they aren't required.
12. Save your changes.

## Configure the Search the Web Action in the Legacy Builder

1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
2. Select the agent that you use for web search, and click **Open in Builder**. If you don’t have a web search agent, click **New Agent** and [create one](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5&language=en_US).
3. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
4. In Agentforce Builder, open the **General Web Search** subagent. If you don’t have the subagent, [add it from the asset library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&release=264.0.0&type=5 "Add a standard subagent to your agent to start from an example built to handle a common business use case. Or add a custom subagent that you built yourself. When you add a subagent to your agent from the asset library, a copy of the subagent is added to your agent.").
5. Select **This Subagent’s Actions**.
6. Select **Search The Web**.
7. Click **Edit Action**.
8. **To set the search provider:** In the Inputs section, navigate to **Search Provider**, and select a search provider from the **Configuration Value** dropdown.
    
    Provider options include BrightData, OpenAI, and You.com. If you don't select a provider, the action uses You.com by default.
9. **To set allowed domains:** In the Inputs section, navigate to **Allowed Domains**, and enter up to 10 allowed domains as a comma-separated list in the **Configuration Input** field. For example: `salesforce.com, example.org`.
    
    Enter domains without `http://`, `https://`, or `www`. The action accepts these prefixes, but they aren't required.
10. **To set excluded domains:** In the Inputs section, navigate to **Excluded Domains**, and enter up to 10 excluded domains as a comma-separated list in the **Configuration Input** field. For example: `wikipedia.org, reddit.com`.
    
    Enter domains without `http://`, `https://`, or `www`. The action accepts these prefixes, but they aren't required.
11. Save the action.