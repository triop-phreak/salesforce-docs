---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e48bf0b65996c9e7f5ded2db5dfb60fe84c6ae4afe76a4f156356ec6147f57aa
title: Configure the Review Offer Flow in Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_clone_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_clone_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adcf83ff930f5fbda8cd4f6a0774cd0140a0a96d024093e39cd940d2aa87a95d
description: Create a flow from a predefined template that triggers an action item to share an offer for review with an application form product participant such as the customer, dealer, or underwriter. When an underwriter selects a proposal as final, they can use the screen flow embedded in the underwriter’s console to quickly assign an action item to a participant. The participant can be a dealer, another underwriter, or the customer who applied. The participant is notified by email when the proposal is shared by them and they can analyze it further and take a decision on the offer.
products:
  - Automotive
release: "264"
---
# Configure the Review Offer Flow in Vehicle and Asset Lending

Create a flow from a predefined template that triggers an action item to share an offer for review with an application form product participant such as the customer, dealer, or underwriter. When an underwriter selects a proposal as final, they can use the screen flow embedded in the underwriter’s console to quickly assign an action item to a participant. The participant can be a dealer, another underwriter, or the customer who applied. The participant is notified by email when the proposal is shared by them and they can analyze it further and take a decision on the offer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19043e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e63 ">To access the flow templates for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e63 ">Vehicle and Asset Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e63 ">To run flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e63 ">Run Flows General User Permission</td>

          </tr>
        </tbody>
      </table>

The Digital Lending: Evaluate Review Offer Action Item orchestrator flow contains these flows. When you clone the parent flow, the child flows get cloned and ready for use automatically.

- The Digital Lending: Assign Application Action Item flow is a screen flow that allows the underwriter to create and assign an application action item.
- Digital Lending: Get Username flow is a autolaunched flow that gets the username of the participant selected by the underwriter.
- The Digital Lending: Review Offer flow is a screen flow that retrieves the application form product proposal record details and displays it for the participant. The participant can use the Work Guide to approve or reject the offer.

1. In Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Search for and select **Digital Lending: Evaluate Review Offer Action Item**.
4. Save your changes and enter a unique orchestration label, such as Evaluate Review Offer Action Item for Vehicle Loans and Leases.
5. Enter a unique orchestration API name.
6. Save and activate the flow.