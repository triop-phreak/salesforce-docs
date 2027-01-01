---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc10cc9ac6ecbe00a2653d4700a24348cae4c5f404ca0082c02437370275ce60
title: Update the Process Insurance Proof Request Salesforce Flow for Service Catalog Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_ins_proof_req_salesforce_flow_for_ser_cat_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_ins_proof_req_salesforce_flow_for_ser_cat_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a105653fc76bde28738ed1fd45c0afe522e780714f0f4a28c9280df19ed140c8
description: To trigger the Process Insurance Proof Request Salesforce flow only for updates in response to Service Catalog Requests, connect the SvcCatalogItemDefinitionID field to your Request Insurance Proof service process. Update the Start element in the cloned Process Insurance Proof Request Salesforce flow and add your Request Insurance Proof service process API name. When a case is created, a Service Catalog Request is created.
products:
  - Insurance
release: "264"
---
# Update the Process Insurance Proof Request Salesforce Flow for Service Catalog Requests

To trigger the Process Insurance Proof Request Salesforce flow only for updates in response to Service Catalog Requests, connect the SvcCatalogItemDefinitionID field to your Request Insurance Proof service process. Update the Start element in the cloned Process Insurance Proof Request Salesforce flow and add your Request Insurance Proof service process API name. When a case is created, a Service Catalog Request is created.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set up the Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales </p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Flow, and then click **Flow**.
2. Click the cloned Process Insurance Proof Request flow orchestration.
3. Click the Record-Triggered Orchestration Start element, then click **Edit**.
    1. In Condition Requirements, select **All Conditions Are Met (AND)**.
    2. Select **SvcCatalogItemDefinitionId** as the field.
    3. Select **Equals** as the operator.
    4. Enter the value of your Service Process Definition ID that you provided while creating an unique version of the Request Insurance Proof service process.
    5. Save and activate the Process Insurance Proof Request flow orchestration.