---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18bdcfd8710e849f10d2aa5790002c453d70052524a6bb36c43f8a6de25a8919
title: Create a Proof of Insurance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_a_proof_of_insurance_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_proof_of_insurance_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b2ce99794083ba720814cd3d9b7e22af6273461a45b485955e731477bd7b3f
description: To fill the Insurance proof details that are required for Insurance Proof, create a PDF template. These form fields are used by Omnistudio Data Mapper to fill the PDF form.
products:
  - Financial Services
release: "264"
---
# Create a Proof of Insurance Template

To fill the Insurance proof details that are required for Insurance Proof, create a PDF template. These form fields are used by Omnistudio Data Mapper to fill the PDF form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d304709e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d304709e46 ">To activate the Proof of Insurance Omniscript: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d304709e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Switch to Salesforce Classic.
2. Click the plus symbol and then select **Documents**.
3. Click **New**.
4. Click **Choose File**, and from Documents, select **FSCInsRqstInsPrfAttachmentTemplate**.
5. In Folders, select **Shared Documents**, and then save your changes.
6. Switch to Salesforce Lightning.
7. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
    
    It can take a little time for the Omniscripts app to open.
8. Select **FSCIns/RequestInsuranceProof**.
9. Click the **CreateAttachment** action.
10. Click the link icon next to FSCInsRqstInsPrfPdfMapper Pre-Transform DataRaptor Interface.
11. Map the fields in the source data to the fields in the output PDF.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The field names in the PDF output must be the same as the field names in the PDF template.