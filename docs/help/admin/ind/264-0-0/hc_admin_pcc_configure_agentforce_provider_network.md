---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffbeaa377ca3789e9632d20c7d3ea1079252efcd000c4aa15bd5507fbccc2987
title: Configure Agentforce for Provider Network Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_agentforce_provider_network.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_provider_network.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f43a44649c0452c96c2a44af4f68bd9ae8f0465da7d155b303284eb283b62b0b
description: To handle provider network searches in Payer Contact Center, configure the flows and subagent settings that support the Provider Network Search subagent.
products:
  - Health
release: "264"
---
# Configure Agentforce for Provider Network Search

To handle provider network searches in Payer Contact Center, configure the flows and subagent settings that support the Provider Network Search subagent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48937e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48937e68 ">To configure Agentforce for Provider Network Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48937e68 ">Contact Center Agent for Health Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48937e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48937e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Provider Network Search subagent identifies a provider's network affiliation for payer contact center reps. This subagent uses the National Provider Identifier (NPI) to maintain data integrity and confirm the correct network mapping.

The subagent uses the Get Provider NPI action to retrieve the NPI by using the internal provider ID, and then uses the Execute Generic EMR Request and Generate Provider Search Payload actions to create a search payload. After the subagent runs this search, it returns the provider's full profile and isolates the network information. This search provides the payer contact center rep with the verified network data required to complete the inquiry.

1. Complete the prerequisite steps listed in [Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5 "To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.").
2. From Setup, in the Quick Find box, enter Contact Center for Health Cloud, and then select **Contact Center for Health Cloud**.
3. Select **Agentforce for Payer Contact Center**.
4. Complete the steps listed in the **Configure Agentforce for Provider Network Search** section.
    
    The guided setup links back to this topic for additional details on individual steps.

- **[Review Payer Contact Center Provider Network Search Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_provider_network_flows.htm&release=264.0.0&type=5)**  
    To support payer contact center processes, review and update provider network search flows.
- **[Configure the Provider Network Search Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_the_provider_network_search_subagent.htm&release=264.0.0&type=5)**  
    To support provider network query processes, review, configure, and add subagents and actions to your payer contact center agent.