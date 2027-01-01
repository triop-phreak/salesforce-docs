---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad99f6f32cb255edbdaf571febc82bf993e0a1d561440e777a0ac8d20242120
title: "Agent Topic: Lending Product Discovery for Digital Origination"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_loan_prod_topic_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_topic_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cff0ae58a7a53acd96056312f94442f66ed0746ca409f04c7928bb7ac82a149e
description: Assists customers with inquiries about available loan products, including questions on loan categories, specific products, and program details.
products:
  - Financial Services
release: "264"
---
# Agent Topic: Lending Product Discovery for Digital Origination

Assists customers with inquiries about available loan products, including questions on loan categories, specific products, and program details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244634e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">To access Digital Lending and Access Loan Product Assistance template:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">
            <p>DigitalLendingAddOn</p>
            <p>AND</p>
            <p style="margin-bottom:0;">DigitalOriginationAgentforceAddOn</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">To use Agentforce Service Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">
            <p>AgentforceServiceAgentManagerAddon</p>
            <p> AND</p>
            <p style="margin-bottom:0;">AgentforceServiceAgentAddOn</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">To set up Einstein Generative AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">
            <p>EinsteinGPTCopilotAddOn, </p>
            <p>EinsteinGPTPlatformAddOn</p>
            <p> AND
            </p>
            <p style="margin-bottom:0;">EinsteinGPTPromptBuilderAddOn</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">To provision <samp class="parmname">Data 360</samp>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">
            <p>GenieDataPlatformStarter</p>
            <p> AND </p>
            <p style="margin-bottom:0;">CdpDataSpaces</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">To use Universal Credit Metering:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244634e67 ">FlexCreditsMeteringAddOn</td>

        </tr>
      </tbody>
    </table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">LendingProductDiscovery</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_loan_prod_categories.htm&amp;language=en_US" target="_blank">Retrieve Loan Product Categories</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_retrieve_loan_prod_by_categories.htm&amp;language=en_US" target="_blank">Retrieve Products By Category</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_product_details.htm&amp;language=en_US" target="_blank">Retrieve Product Details</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_programs_by_product.htm&amp;language=en_US" target="_blank">Retrieve Programs By Product</a>
              </p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_program_details.htm&amp;language=en_US" target="_blank">Retrieve Program Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_analyze_estimated_loan_amount.htm&amp;language=en_US" target="_blank">Analyze Estimated Loan Amount</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- "Can you show me all available loan products and their eligibility criteria?"
- "What are the interest rates and terms for the Personal Loan category?"
- "Show me the detailed terms and conditions for Personal Loan Flexi 10 including any hidden fees."
- "Which of these loan products currently offer promotional interest rates and what are the specific discounted rates?"

## Guidelines and Considerations

- To use agent actions associated with the Lending Product Discovery topic, assign the Digital Lending User permission set to grant Read access to the Product, Program, Program Product, Term, Term Related Object, Product List Rate, and Product Fee objects.
- The Loan Product Assistance agent actions are built using Salesforce flows which include only the necessary fields. You can customize these actions to include additional fields. To tailor the flow's business logic to your needs, clone the standard agent actions available in Agentforce Assets.
- Digital Lending should be enabled to create Term, Product Fee, Product List Rate records. Grant Read access to all these records and configure the sharing settings accordingly.
- You can use the [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&language=en_US) standard action with this topic. This action uses Data 360 credits.