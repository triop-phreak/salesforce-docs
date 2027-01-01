---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac2c3b7ab2cf17acb6a6ce9157ef70f6408a929b89f65008375a0104b1415e20
title: Add Contract Status Picklist Values for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_contract_status_picklist_values_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a45b3f9612bd5cb42f9e986d7c4bf29d2d66b927e49e704aa00dc3d6993961d
description: You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Contract Status Picklist Values for CME Winter '23 and Later Releases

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125679e66">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125679e71">
                  <p style="margin-bottom:0;">API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125679e76">
                  <p style="margin-bottom:0;">Status Category</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Draft</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Awaiting Approval</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Awaiting Signature</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Approved</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Cancelled</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Negotiating</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Rejected Internally</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Signature Declined</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">In Approval Process</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Signed</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e66 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e71 ">
                  <p style="margin-bottom:0;">Terminated</p>
                </td>
                <td data-label="Status Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d125679e76 ">
                  <p style="margin-bottom:0;">Activated</p>
                </td>
              </tr>
            </tbody>
          </table>
6. Click **Save**.