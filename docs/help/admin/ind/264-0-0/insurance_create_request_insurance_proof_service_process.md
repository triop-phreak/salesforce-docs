---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62632d38fc62895eb31c6701e0da8cb8cd98f73525f78422c411a118f0b31a94
title: Create a Request Insurance Proof Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_request_insurance_proof_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_request_insurance_proof_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e96430884168973de292607ff9337432f86220f46b45899148a087966bd5a8d
description: Create a unique version of the Request Insurance Proof service process and enter the details.
products:
  - Insurance
release: "264"
---
# Create a Request Insurance Proof Service Process

Create a unique version of the Request Insurance Proof service process and enter the details.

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

1. In Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Click **New Service Process**, and then click **Create from Template**.
3. Select **Request Insurance Proof**, and click **Save & Launch**.
4. Enter a process name and a unique API name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Make a note of the API name. It is used in the Process Insurance Proof Request orchestration template. Here, we have FSCIns\_RequestInsuranceProof as the API name used for the new service process which is used in orchestration initiation conditions \[Record.SvcCatalogItemDefinition.DeveloperName in the image\].
    
    ![Illustrates how the API name is used in the Set Entry Conditions formula.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_broker_api_name.png)
5. Update the short and long description.
6. Save your changes.