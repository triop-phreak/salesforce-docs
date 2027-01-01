---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47c7e5086d0e2775522edc750c753a238903b18d2639b890f2a5ec16df42427a
title: Upload and Map the Proof of Insurance PDF Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_upload_proof_ins_pdf_temp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_upload_proof_ins_pdf_temp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d877ecd764aa54e7fc2c975508e186d8c7a65d89f1edebd235973656cfcdded
description: Upload the PDF template that’s used to generate the proof of insurance document. Map the intake data to this PDF by using an Omnistudio Data Mapper.
products:
  - Financial Services
release: "264"
---
# Upload and Map the Proof of Insurance PDF Template

Upload the PDF template that’s used to generate the proof of insurance document. Map the intake data to this PDF by using an Omnistudio Data Mapper.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d83856e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83856e75 ">To activate the Proof of Insurance Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83856e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When a policyholder requests proof of insurance, Salesforce generates a filled PDF document. To enable this, upload the standard template file and map its fields to the Omniscript that captures the request data. Make sure that the field names in the PDF template match the field names in your Data Mapper output.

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