---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b52ac64720209a3f96b82862b81295418097f3e08867c6eaec561bd95f150a2
title: "Example: Create a Custom Flow for Underwriting Rule Evaluation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_execute_underwriting_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_execute_underwriting_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ab90c55f4cc6ed4527c52464df1f0b195e93e6659d6edae604dec6fdc21ef20
description: Set up a flow to trigger underwriting rule evaluation. This flow uses an Apex class to call the Underwriting Rules Invoke API directly from the Quote record.
products:
  - Insurance
release: "264"
---
# Example: Create a Custom Flow for Underwriting Rule Evaluation

Set up a flow to trigger underwriting rule evaluation. This flow uses an Apex class to call the Underwriting Rules Invoke API directly from the Quote record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

This example shows the basic approach to executing underwriting rules. You can customize the flow and API behavior based on your business needs.

1. Create an Apex class to send the Quote ID and To Stage values from a flow to the Insurance Underwriting Rules Invoke API. This class sends a POST request to the Underwriting Rules Invoke API, and returns the underwriting rule API names and their execution status.
2. Create a custom screen flow to take user inputs and evaluate underwriting rules.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358452e96">Element Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358452e99">Element Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358452e102">Components</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358452e105">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Element Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e96 ">Screen</td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e99 ">Enter Inputs</td>

                <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e102 ">
                  <p>Text Input: Quote ID</p>
                  <p style="margin-bottom:0;">Text Input: To Stage</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e105 ">Collects user inputs for the flow.</td>

              </tr>
              <tr class="">
                <td data-label="Element Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e96 ">Action</td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e99 ">Send POST Request</td>

                <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e102 ">-</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e105 ">Calls the Apex class to send a POST request to the Insurance Underwriting
                  Rules Invoke API.</td>

              </tr>
              <tr class="">
                <td data-label="Element Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e96 ">Screen</td>

                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e99 ">Display Results</td>

                <td data-label="Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e102 ">Display Text: Underwriting Rule Details</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d358452e105 ">Shows the API response from the Action element, which includes underwriting
                  rule API names and their execution status.</td>

              </tr>
            </tbody>
          </table>
    
    For rules that use Constraint Rules Engine, the API response also includes line item IDs and product details for items where the rule executed successfully.
    
    ![Underwriting Rules Custom Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ins_underwriting_custom_flow.png)
3. Create a custom button for the Quote object.
4. From the Object Manager, link the custom button to the flow.

After product admins create a custom button and configure the custom flow, insurance reps can click the custom button and enter the required input to launch the flow.