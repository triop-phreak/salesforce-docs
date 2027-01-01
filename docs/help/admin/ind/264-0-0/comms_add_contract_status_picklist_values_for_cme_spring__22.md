---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7c2a6589761c83c0b554b24eec2fd278b60dfbc4e67f75df511c904f6598b46
title: Add Contract Status Picklist Values for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_contract_status_picklist_values_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_contract_status_picklist_values_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12f2b95e2f4051ab1290c4d10e95d41f60a5332fb94be7596c1bc57ff9f24e6f
description: You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
products:
  - Communications
  - Media
  - Energy and Utilities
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224908e68">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224908e73">
                  <p style="margin-bottom:0;">API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224908e78">
                  <p style="margin-bottom:0;">Status Category</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e68 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e73 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d224908e78 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
            </tbody>
          </table>
6. Click **Save**.