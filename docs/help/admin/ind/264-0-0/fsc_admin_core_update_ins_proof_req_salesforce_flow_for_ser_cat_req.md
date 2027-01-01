---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aa601272f73995d2bc01b3b2ee38c9c095bac4e89dc6b32eaabd8e8b05b1a8e
title: Update the Process Insurance Proof Request Salesforce Flow for Service Catalog Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_update_ins_proof_req_salesforce_flow_for_ser_cat_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_update_ins_proof_req_salesforce_flow_for_ser_cat_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aa9a43da4fe29d8ca826d49da13f1e22dc3f4ba0ab8a4141d85e91a289567a3
description: To trigger the Process Insurance Proof Request Salesforce flow only for updates in response to service catalog requests, connect the SvcCatalogItemDefinitionID field to your Request Insurance Proof service process. Update the Start element in the cloned Process Insurance Proof Request Salesforce flow and add your Request Insurance Proof service process API name. When a case is created, a service catalog request is created.
products:
  - Financial Services
release: "264"
---
# Update the Process Insurance Proof Request Salesforce Flow for Service Catalog Requests

To trigger the Process Insurance Proof Request Salesforce flow only for updates in response to service catalog requests, connect the SvcCatalogItemDefinitionID field to your Request Insurance Proof service process. Update the Start element in the cloned Process Insurance Proof Request Salesforce flow and add your Request Insurance Proof service process API name. When a case is created, a service catalog request is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236013e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236013e46 ">To use the Request Insurance Proof service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236013e46 ">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case, Service
                Catalog Request objects Read, Create, Edit, Delete, View All Records</p>
              <p>AND </p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Basic OR Financial Services Cloud
                Standard</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, and then click **Flow**.
2. Click the cloned Process Insurance Proof Request flow orchestration.
3. Click the Record-Triggered Orchestration Start element, and then click **Edit**.
    1. In Condition Requirements, select **All Conditions Are Met (AND)**.
    2. Select **SvcCatalogItemDefinitionId** as the field.
    3. Select **Equals** as the operator.
    4. Enter the value of the Service Process Definition ID that you provided when you created a unique version of the Request Insurance Proof service process.
    5. Save and activate the Process Insurance Proof Request flow orchestration.