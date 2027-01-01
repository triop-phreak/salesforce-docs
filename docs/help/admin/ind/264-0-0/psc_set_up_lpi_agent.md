---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae2a54db8ebf48f723cb2c61c145ec6f0fdbb61465794c39f20df1e8cb05c5df
title: Set Up the Constituent Agent for LPI Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_lpi_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_lpi_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c859ebe876c6e685a96ee35ffc0cb10f3d70e48472c41fda16e98c8f093afe85
description: Set up and deploy the Constituent Agent for LPI Assistance on your Experience Cloud site. Configure the required licenses, prepare your policy manuals, and deploy the agent to your License and Permit portal.
products:
  - Public Sector
release: "264"
---
# Set Up the Constituent Agent for LPI Assistance

Set up and deploy the Constituent Agent for LPI Assistance on your Experience Cloud site. Configure the required licenses, prepare your policy manuals, and deploy the agent to your License and Permit portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. Create and activate the agent.
    1. From Setup, in the **Quick Find** box, enter Agents, and then select **Agentforce Agents**.
    2. Select **Create from Template** and select **Agentforce Service Agent**.
    3. Add the **Licensing, Permit, and Inspection (LPI)** subagent.
        
        Click **New**, and select **Add from Asset Library**.
    4. Search for and select the **Licensing, Permit, and Inspection (LPI)** subagent, and then click **Finish**.
    5. Activate the agent.
2. Set up user access for the Digital Agent user.
    
    The agent runs in the context of the Digital Agent user.
    
    1. Assign the **AgentforceForPublicSectorPslForAIAgents** permission set license to the Digital Agent user.
3. Deploy the agent to your Experience Cloud site.
    1. From the **Experience Builder**, add the **Embedded Messaging** component to your License and Permit portal.
    2. Route conversations to your agent by creating an inbound Omni-Channel flow.
    3. In the flow's **Route Work** action, select **Agentforce Service Agent** as the type and select your specific LPI agent.