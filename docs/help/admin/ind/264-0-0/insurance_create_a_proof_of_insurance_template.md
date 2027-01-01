---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 845e9b3307aeab8d356323e20df43ffc703921300b2743f0baa6d5b0f61918e7
title: Create a Proof of Insurance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_proof_of_insurance_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_proof_of_insurance_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e76d95c774100aeda8a3d261e088642a08c0c19015e980081cdcfd9634843b
description: Create a PDF template with form fields to fill the Insurance proof details that are required for Insurance Proof. These form fields are used by Omnistudio Data Mapper to fill the PDF form.
products:
  - Insurance
release: "264"
---
# Create a Proof of Insurance Template

Create a PDF template with form fields to fill the Insurance proof details that are required for Insurance Proof. These form fields are used by Omnistudio Data Mapper to fill the PDF form.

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

1. Switch to Salesforce Classic.
2. Click the plus symbol and then select **Documents**.
3. Click **New**.
4. Click **Choose File**, and from Documents, select **FSCInsRqstInsPrfAttachmentTemplate**.
5. In Folders, select **Shared Documents**, and then save your changes.
6. Switch to Salesforce Lightning.
7. In the Omnistudio app, from the navigation bar, select **Omniscripts**. It can take a little time for the Omniscripts app to open.
8. Select **FSCIns/RequestInsuranceProof**.
9. Click the **CreateAttachment** action.
10. Click the link icon next to FSCInsRqstInsPrfPdfMapper Pre-Transform DataRaptor Interface.
11. Map the fields in the source data to the fields in the output PDF.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The field names in the PDF output must be the same as the field names in the PDF template.