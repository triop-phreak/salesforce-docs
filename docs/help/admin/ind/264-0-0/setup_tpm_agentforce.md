---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1083679636f42f811ae587e0b11b05e6b3f9692cf6229484d17409d7e3145491
title: Set Up Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/setup_tpm_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.setup_tpm_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e4d574ec296cb2d20364488442847dd1e0b12e02a8fe09f061f2354e34965fb
description: System admins must set up the Agentforce.
products:
  - Consumer Goods
release: "264"
---
# Set Up Agentforce

System admins must set up the Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Add Picklist Values in the RTR Report Configuration object](https://help.salesforce.com/s/articleView?id=ind.add_rtr_picklist_values.htm&release=264.0.0&type=5)**  
    In the RTR Report Configuration object's Usage picklist, add a picklist value to specify that Agents can read measure values in the real-time report.
- **[Create Real-Time Reports](https://help.salesforce.com/s/articleView?id=ind.create_rtr_datasource.htm&release=264.0.0&type=5)**  
    Create the RTR report configuration so the agent can read measure values.
- **[Enable Agentforce](https://help.salesforce.com/s/articleView?id=ind.enable_agentforce.htm&release=264.0.0&type=5)**  
    Turn on Agentforce.
- **[Create the TPM KAM Agent](https://help.salesforce.com/s/articleView?id=ind.activate_tpm_agent.htm&release=264.0.0&type=5)**  
    Create the Trade Promotion Management (TPM) KAM agent using the Agentforce Employee Agent template.
- **[TPM Agent Actions](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_agent_actions.htm&release=264.0.0&type=5)**  
    An agent uses a large language model to choose its actions. Configure the inputs and outputs of each action to control the information it uses and returns.
- **[Agent Topics](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_agent_topics.htm&release=264.0.0&type=5)**  
    An agent topic groups the related tasks that an agent can handle. Test and refine a topic with a preview conversation in Agentforce Builder.
- **[Configure Agent Context Variables, Filters, and Mappings](https://help.salesforce.com/s/articleView?id=ind.tpm_task_configure_agent_context.htm&release=264.0.0&type=5)**  
    To ensure the agent acts consistently, set up its context variables, filters, and map them to the appropriate actions within each topic.
- **[Enable KAM Agent](https://help.salesforce.com/s/articleView?id=ind.tpm_enable_kamagent.htm&release=264.0.0&type=5)**  
    Turn on Trade Promotion Management Agents in Setup so that your org can use the Key Account Manager (KAM) agent.
- **[Activate the TPM KAM Agent](https://help.salesforce.com/s/articleView?id=ind.activate_tpm_kam_agent.htm&release=264.0.0&type=5)**  
    Open the TPM KAM Agent in Agentforce Builder and activate it to make it available to your users.
- **[Grant Agent Access to a User](https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_permission_set.htm&release=264.0.0&type=5)**  
    To let users interact with the KAM Agent, add the agent to a new or existing permission set.