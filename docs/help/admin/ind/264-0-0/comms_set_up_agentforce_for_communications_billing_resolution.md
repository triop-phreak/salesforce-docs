---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd8b2c1a59687cc3e636cbdfedbb5834707b729fdd9f2c5df29d96328c4bdaa4
title: Set Up Agentforce for Communications Billing Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_agentforce_for_communications_billing_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_communications_billing_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815f01d718bcf35bbb9246beba5485c9b95d44c151b5d9ef48ffb5afe61d53c4
description: To give service reps and other users access to the powerful generative AI features for billing resolution, admins must set up Einstein Generative AI and Agentforce. Service reps can work with the standard Agentforce subagents provided in Communications Cloud.
products:
  - Communications
release: "264"
---
# Set Up Agentforce for Communications Billing Resolution

To give service reps and other users access to the powerful generative AI features for billing resolution, admins must set up Einstein Generative AI and Agentforce. Service reps can work with the standard Agentforce subagents provided in Communications Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65500e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65500e69 ">To set up Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65500e69 ">
              <p>Manage AI Agents AND the admin user permission for the agent type that you want to
                create</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Enable Einstein for Communications.](https://help.salesforce.com/s/articleView?id=ind.comms_enable_einstein_for_communications_and_service_console.htm&language=en_US)
2. Open the agent **Open in Builder**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To create an agent, see [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&language=en_US).
3. [Add the Billing Resolution subagent to your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&language=en_US).
4. Activate your agent.
5. From Setup, in the Quick Find box, enter Object Manager, and select it.
6. Open Account object.
7. Click **Fields & Relationships**, and select **Account Number**.
8. Click **Set Field-Level Security**, and select **Visible**.
9. Save your changes.

#### See Also

- [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm&language=en_US)