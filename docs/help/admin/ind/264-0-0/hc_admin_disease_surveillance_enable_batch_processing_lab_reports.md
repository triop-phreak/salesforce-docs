---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bfe0a36d99ffb62afcac7abe62a78b7007fa3e6892c2a15f4150965f1e0946b
title: Create a Template for Batch Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_enable_batch_processing_lab_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_enable_batch_processing_lab_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f482f339a55c4759a275e3dc5a53dbd816a03bc64203d7d9a21dbaa581cae3f6
description: Create a batch processing template by using standard or custom templates to automate high-volume file data extraction. Configure execution schedules, specify source folders for file uploads, and define setup details that maximize processing efficiency.
products:
  - Health
release: "264"
---
# Create a Template for Batch Processing

Create a batch processing template by using standard or custom templates to automate high-volume file data extraction. Configure execution schedules, specify source folders for file uploads, and define setup details that maximize processing efficiency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93811e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93811e68 ">To enable Batch Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93811e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Disease Surveillance permission set</p>
              <p>AND</p>
              <p>Data Cloud Architect permission set</p>
              <p>AND</p>
              <p>Document AI permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Admin user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

On Batch Document AI for Health, Create Batch Template adds one template to the batch list. A template can be used only once in that list. More than one active template can use the same source folder.

1. From Setup, in the Quick Find box, enter Public Health Settings, and then select **Public Health Settings**.
2. Under Set Up Batch Document AI for Health, click **Go to Setup**, and turn on **Batch Document AI for Health**.
    
    This switch processes many PDFs in one scheduled run. Document AI for Health, for one document at a time, is already on.
3. In Setup, find and select **Batch Document AI for Health**.
4. Under Create Batch Template, click **Create**.
5. From the Select a Template dropdown menu, select a standard or custom template to use for batch extraction.
6. In the Select Batch Docs Folder Location section, choose a folder where documents are uploaded for the document extraction request.
    
    When Auto-Identify Templates is on, a scheduled run uses the folder timestamp to match each new file to one of the active templates for that folder. Each file is processed once. If no template matches, the Document Extraction Request is unidentified so a user can assign a template and run extraction again.
    
    Documents uploaded to these folders are automatically queued for batch extraction.
7. In **Associated User**, select the user to notify if the batch job fails.
    
    The user must have the manage permission for the batch docs folder.
8. Specify the start date and time for the first batch document processing run.
    
    The system automatically updates this timestamp after each run and processes only the new documents added after the specified time.
9. To pause the batch process after extraction so that users can review and adjust data mappings before the records are saved, turn on **Review Before Save**.
10. Save your work.

Next, [schedule a batch job](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_schedule_batch_job_doc_processing.htm&language=en_US&type=5) to process the documents at defined intervals.

#### See Also

- [_Salesforce Help_: Create Custom Extraction Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_custom_template.htm&language=en_US)
- [_Salesforce Help_: Customize Context Definition for Document Extraction](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_customize_context_definition.htm&language=en_US)