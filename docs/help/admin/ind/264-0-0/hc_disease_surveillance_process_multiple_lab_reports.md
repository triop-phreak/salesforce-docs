---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed93f00a01a98d975723fe6453f0f5f6a12b05cd6ac587d2161d5de65f52427d
title: Process Multiple Healthcare Reports for Disease Investigation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_disease_surveillance_process_multiple_lab_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_process_multiple_lab_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc23a9e0d87b9d69b495d891d87923438b77ae09fe94c2c60cf3ebfcd7e0dcb4
description: Upload your healthcare PDFs to a designated folder for automated batch extraction. Review and update the extracted information on the Document Extraction Request object to ensure accuracy and correct mapping to Health Cloud objects.
products:
  - Health
release: "264"
---
# Process Multiple Healthcare Reports for Disease Investigation

Upload your healthcare PDFs to a designated folder for automated batch extraction. Review and update the extracted information on the Document Extraction Request object to ensure accuracy and correct mapping to Health Cloud objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127631e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127631e68 ">To use Batch Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127631e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Data Cloud User permission set</p>
              <p>AND</p>
              <p>Disease Surveillance permission set</p>
              <p>AND</p>
              <p>Document AI permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud AI Assistive Agent permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Files**.
2. Select the folder designated for batch processing.
    
    The folder where you can upload the documents for processing is created by your Salesforce admin. If you can’t find the folder, contact your admin.
3. Upload your PDFs to the folder.
    
    Each run processes up to 60 documents. Files beyond 60 wait for the next run.
    
    The system runs automatically at scheduled intervals, and processes the files.

Review the extracted details on the Document Extraction Request record page. In the Extracted Objects and Relations section, use the search field to find an extracted object, and use the up and down arrows to move between matching results. Select the **All** tab to view every extracted object, or the **Needs Review** tab to view objects that require review. Scroll through the list to see more objects and their relationships.

To map extracted data to an existing record, select **Map extracted data to an existing record**, and then click **Match Record**. In the Map to Record window, select a suggested record or search for an existing record, and then confirm the selection.

If the request is unidentified, assign the correct template and run extraction again. Auto-Identify is available when you extract one document.