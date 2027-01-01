---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 126136cac0bc75b0105bbf06b0f7cf40c75072fc62c6f297b1903b9fd340d3be
title: Add Contract Status Picklist Values for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_contract_status_picklist_values_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e50c9453e72d122c4eee4cb42fb9b41a750b0d2bb1c26dad612d47e692581204
description: You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Contract Status Picklist Values for CME Spring '22

You probably have these picklist values already added, but verify the contract status picklist values using this procedure.

1. Using the App Launcher, open **Contracts**.
2. From the Setup menu, select **Edit Object**.
3. On the left-hand side, choose **Fields & Relationships**.
4. In the Field Label column, click **Status**.
5. Scroll down to Contract Status Picklist Values, and add the following values.
    
    For each value, select the record types of **Contract** and **Read Only**. The available selections are based on record types assigned to the contract object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106387e70">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106387e75">
                  <p style="margin-bottom:0;">API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106387e80">
                  <p style="margin-bottom:0;">Status Category</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e70 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e75 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d106387e80 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
            </tbody>
          </table>
6. Click **Save**.