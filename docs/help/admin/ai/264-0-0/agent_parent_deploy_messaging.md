---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b64b382093cbefe2232ab8446ce8a1c400b5bd2d002a4fe6b8fd8ff4b09cb340
title: Connect an Agent to Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_parent_deploy_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f78459842fae1822ee5de5653256a0c5b756cbd53ac2ddcbfa7785adb8380809
description: Route conversations to your Agentforce Service agents and Agentforce Employee agents with messaging channels, including Enhanced Chat and other enhanced messaging channels. Learn how to use context variables, multiple languages, and progess indicators in messaging channels.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect an Agent to Messaging

Route conversations to your Agentforce Service agents and Agentforce Employee agents with messaging channels, including Enhanced Chat and other enhanced messaging channels. Learn how to use context variables, multiple languages, and progess indicators in messaging channels.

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

- **[Connect a Service Agent to Enhanced Messaging Channels](https://help.salesforce.com/s/articleView?id=ai.service_agent_messaging.htm&release=264.0.0&type=5)**  
    Route conversations to a Service agent with enhanced messaging channels, including Partner Messaging.
- **[Create a Custom Response Format for Messaging](https://help.salesforce.com/s/articleView?id=ai.agent_messaging_custom_response_format.htm&release=264.0.0&type=5)**  
    To reference a custom messaging component throughout your agent’s instructions and reasoning actions, create a response format for it.
- **[Use Context Variables in Messaging Conversations](https://help.salesforce.com/s/articleView?id=ai.service_agent_context_variables.htm&release=264.0.0&type=5)**  
    Personalize agent conversations over messaging channels with context variables. Context variables let your agent use Messaging Session record fields as action inputs.
- **[Show Progress Indicators in Bring Your Own Channel](https://help.salesforce.com/s/articleView?id=ai.service_agent_messaging_byoc_progress_indicators.htm&release=264.0.0&type=5)**  
    Progress indicators tell the messaging user what actions an Agentforce Service agent is taking behind the scenes of a Bring Your Own Channel messaging session. Standard actions come with pre-written progress indicators, such as "Doing research" or "Analyzing". To customize the progress indicator for an action, edit its loading text.