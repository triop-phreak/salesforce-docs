---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04510151d02962af890c5ad7742e1b9d1d0ca9b747495cd7b819b7fa1bd2b1e8
title: Clone a Context Definition for Vehicle and Asset Lending Proposals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_context_definition_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_context_definition_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f58d4eaf3ce5ffd80801939143c03ac283000e3f97c704563a4099927a709d4
description: When customers or agents use the intake guided flow to submit an application for a loan or a lease, they are shown the estimated monthly payment, interest rate, and repayment term based on the information they provide. Use the predefined LendingProductProposalContext definition and its context mapping in a pricing procedure that dynamically calculates the interest rate for a proposal. The context definition nodes represent the typical proposal attributes such as stage, term, interest rate, validity, and amount. The context mapping maps the attributes to the fields of the Application Form Product Proposal object which stores the proposal details.
products:
  - Automotive
release: "264"
---
# Clone a Context Definition for Vehicle and Asset Lending Proposals

When customers or agents use the intake guided flow to submit an application for a loan or a lease, they are shown the estimated monthly payment, interest rate, and repayment term based on the information they provide. Use the predefined LendingProductProposalContext definition and its context mapping in a pricing procedure that dynamically calculates the interest rate for a proposal. The context definition nodes represent the typical proposal attributes such as stage, term, interest rate, validity, and amount. The context mapping maps the attributes to the fields of the Application Form Product Proposal object which stores the proposal details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63478e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63478e63 ">To clone context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63478e63 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

Digital Lending, Vehicle and Asset Lending, and Context Definitions must be turned on in your org.

1. In Setup, in the quick find box, enter Context Definitions, and select Context Definitions.
2. On the Standard Definitions tab, click ![Dropdown Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png) for the LendingProductProposalContext record and click **Clone**.
3. Enter the name ApplicationFormProductProposal and save your changes.
4. Go to the **Custom Definitions** tab and find the cloned definition.
5. On the Map Data tab, click ![Dropdown Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png), and click **Edit SObject Mapping**.
6. Update the Mapping name from LendingProductProposalMapping to ApplicationFormProductProposal and click **Map**.
7. Go back to the Context Definition tab and click **Activate**.

You can extend the context definition and mapping to add more attributes as per your business requirements.