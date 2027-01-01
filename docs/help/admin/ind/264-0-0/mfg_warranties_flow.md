---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97c025f86400201108ba218360c8957b90f66ddaab4d0531897ade967f50ef27
title: Create a Flow for Your Warranty Claim Adjudication Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e22210e5f52da08645d29376cc358b4e604cbbb737bafae7a3e11a6152660e20
description: Create a record-triggered flow to retrieve warranty claim details by using Context Service, invoke an expression set to adjudicate warranty claims, and perform actions based on the adjudication of the claim.
products:
  - Manufacturing
release: "264"
---
# Create a Flow for Your Warranty Claim Adjudication Process

Create a record-triggered flow to retrieve warranty claim details by using Context Service, invoke an expression set to adjudicate warranty claims, and perform actions based on the adjudication of the claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107036e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107036e63 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107036e63 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107036e63 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107036e63 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. Create a record-triggered flow that triggers when a Claim record with the Submitted status is created or updated.
2. Add an Action element that invokes the Build Context action to populate the context with the warranty claim information.
3. Add an Action element that invokes the expression set version, and specify appropriate resources as input and output values in the action element.
4. Add an Action element that invokes the Persist Context Data action to store the cached context data about the warranty claim.
    
    Storing the cached context data lets you use the warranty claims information in downstream processes.
5. Add other elements in the flow to determine how the output from the expression set version is returned or processed.
6. Save and activate the flow.