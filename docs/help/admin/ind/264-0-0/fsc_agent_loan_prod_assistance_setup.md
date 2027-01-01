---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c26dd580bb81b3b54a682605f1543ff686f860e68f838a78445fef79226a132
title: Set Up Agentforce Loan Product Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_loan_prod_assistance_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_assistance_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8953b983aef5bb5d582aa6677647424c269d26f2ad28a18921cfbc8a416c5075
description: Agentforce Service agents can efficiently support customers by handling common loan product inquiries. The Loan Product Assistance template provides a streamlined way to manage borrower questions, delivering information on loan categories, specific products, and their respective programs.
products:
  - Financial Services
release: "264"
---
# Set Up Agentforce Loan Product Assistance

Agentforce Service agents can efficiently support customers by handling common loan product inquiries. The Loan Product Assistance template provides a streamlined way to manage borrower questions, delivering information on loan categories, specific products, and their respective programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d338292e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">To access Digital Lending and Access Loan Product Assistance template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">
              <p>DigitalLendingAddOn</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DigitalOriginationAgentforceAddOn</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">To use Agentforce Service Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">
              <p>AgentforceServiceAgentManagerAddon</p>
              <p>
                AND</p>
              <p style="margin-bottom:0;">AgentforceServiceAgentAddOn</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">To set up Einstein Generative AI and prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">
              <p>EinsteinGPTCopilotAddOn, </p>
              <p>EinsteinGPTPlatformAddOn</p>
              <p> AND
              </p>
              <p style="margin-bottom:0;">EinsteinGPTPromptBuilderAddOn</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">To provision <samp class="parmname">Data 360</samp>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">
              <p>GenieDataPlatformStarter</p>
              <p> AND </p>
              <p style="margin-bottom:0;">CdpDataSpaces</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">To use Universal Credit Metering:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338292e71 ">FlexCreditsMeteringAddOn</td>

          </tr>
        </tbody>
      </table>

1. Turn on Loan Product Assistance to access prebuilt Loan Product Assistance template and Lending Product Discovery topic.
    1. In Setup, find and select **Digital Lending**.
    2. Turn on **Loan Product Assistance in Agentforce**.
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
3. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US) by using the Loan Product Assistance agent template and configure the settings according to your needs.
4. Grant the agent the additional access that it needs. Enable read access to Digital Lending objects such as Product, Program, Program Product, Term, Term Related Object, Product List Rate, and Product Fee.
5. Enable Digital Lending Admin User permission and assign it to the agent.
6. To test the agent, either enable criteria-based sharing for the objects or set them to public.

Deploy the agent to the Experience Cloud site. The Loan Product Assistance Agent works with both guest and logged-in users in Experience Cloud. While it is primarily designed for public data and guest users, you can configure it to also support logged-in users.

#### See Also

- [_Trailhead_: Configure Agentforce for Service](https://trailhead.salesforce.com/content/learn/projects/quick-start-build-your-first-agent-with-agentforce/configure-an-agentforce-service-agent)
- [_Salesforce Help_: Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US)