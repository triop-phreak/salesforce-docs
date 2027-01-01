---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3817e0bb195337a07e90cf83626eda12a40787d2fd8f017d518a299fea44372a
title: Turn On Generative AI Features for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_ai_agents_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_ai_agents_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90bb8aa2f9b3b28af72bbc520a344c68e4c02d4ecf75d31080e61ec777f676e7
description: Turn on the generative AI features required for AI agents in your org.
products:
  - Health
release: "264"
---
# Turn On Generative AI Features for Health Cloud

Turn on the generative AI features required for AI agents in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216509e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216509e68 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216509e68 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
    - [Verify that Data 360 is provisioned and set up in your org](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&type=5&language=en_US)
    - [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
    - [Set up Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5&language=en_US)
    - [Turn on Einstein Data Collection and Storage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US)
2. From Setup, in the Quick Find box, enter Health Cloud, and then select **Health Cloud**.
3. Turn on **Einstein for Health Cloud**.
4. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).

Now that you’ve completed the prerequisites, [create an agent for Provider Matching](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_create.htm&type=5&language=en_US).