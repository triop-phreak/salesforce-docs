---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7321f9273ff8311cf7c24624fd2ab52d78084eefe33febe87e4a1964a1253b6c
title: Personalize Enhanced Chat v2 Interface with Custom Lightning Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_enhanced_chat_v2_custom_lightning_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_enhanced_chat_v2_custom_lightning_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a551a44f12c6eb77b330e66a05e2b7f46cb13885338fb86d938a0e73b00a02e
description: With custom Lightning types, you can enhance the UI of custom agent actions for Agentforce Employee agents in the Agentforce panel in Lightning Experience. This capability applies to agent actions that use Apex as the data type for inputs or outputs.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Personalize Enhanced Chat v2 Interface with Custom Lightning Types

With custom Lightning types, you can enhance the UI of custom agent actions for Agentforce Employee agents in the Agentforce panel in Lightning Experience. This capability applies to agent actions that use Apex as the data type for inputs or outputs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required
                add-on licenses vary by agent type.</a>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>This article applies to: Agentforce Service agents and Agentforce Employee
                agents</p>
              <p style="margin-bottom:0;">To learn about channel support for other agent types, see the documentation for
                that type.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create a custom lightning type](https://help.salesforce.com/s/articleView?id=platform.lt_create.htm&type=5&language=en_US).
2. Configure the Lightning type components.
    1. Customize how user input is collected by [defining the input component](https://help.salesforce.com/s/articleView?id=platform.lt_change_in_apex.htm&type=5&language=en_US).
    2. Customize how data is presented to the user by [defining the output component](https://help.salesforce.com/s/articleView?id=platform.lt_change_out_apex.htm&type=5&language=en_US).
3. [Integrate the custom Lightning type into your agent action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_clt_integrate.htm&release=264.0.0&type=5 "Connect a custom Lightning type to an agent action's input or output to apply your custom user interface.").
4. Deploy your custom Lightning type bundle to Lightning Experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Testing or previewing custom Lightning types for Agentforce Service agent in Agentforce Builder is not supported. To test and preview custom Lightning types for Agentforce Service agent, navigate to the Embedded Service Deployments Settings page and click **Test Enhanced Web Chat**.