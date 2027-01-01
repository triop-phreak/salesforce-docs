---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d8672398bbcfaf1fea499a703b9c55bcbebc432ca89cd7041df4db6b8c39f28
title: Use Custom Templates to Extract Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_document_ai_use_custom_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_use_custom_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 790de375c355f96e131b8655a9389910e8702de5696963fa771e151699d4c82f
description: Leverage custom extraction templates to meet your organization's specific business requirements. Capture the right data from health documents by using templates designed for your workflows. Extract data from health documents and map it to the Health Cloud data model to deliver trusted, high quality data that support effective public health surveillance and decision-making.
products:
  - Health
release: "264"
---
# Use Custom Templates to Extract Documents

Leverage custom extraction templates to meet your organization's specific business requirements. Capture the right data from health documents by using templates designed for your workflows. Extract data from health documents and map it to the Health Cloud data model to deliver trusted, high quality data that support effective public health surveillance and decision-making.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233380e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233380e68 ">To use Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233380e68 ">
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

Custom extraction templates must be available in the Extraction Templates table on the Document AI for Health setup page. The Status column shows whether a template is active or inactive. Use an active template for extraction. The availability of custom templates and configuration depends on how your Salesforce admin sets them up for your organization. Contact your Salesforce admin if you need help.

1. From the App Launcher, find and select **Document Extraction Request**.
2. Click **Extract Document**.
3. Click **Upload Files**, select the file you want to extract data from, and then click **Done**.
    
    To extract a file that is already in Amazon S3, select the file from the Amazon S3 folder instead of uploading it. Your admin completes [External File Storage with Amazon S3 for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_external_file_storage_amazon_s3.htm&release=264.0.0&type=5 "Connect Amazon Simple Storage Service (S3) to Salesforce to manage high-volume files without leaving the Salesforce platform. Healthcare organizations can access, search, stream, and attach files directly within Health Cloud to meet strict compliance and storage requirements.") first.
4. From the list of recently uploaded files, select the file that you uploaded, and click **Next**.
5. On Review Extraction Configuration, under Review Template Type, click **Auto-Identify**.
    
    Document AI compares the file with the active extraction templates and fills Template Type. To use a specific custom template, select it from **Template Type**.
6. Review the Records to Extract section to confirm that all required fields are selected for extraction.
7. Click **Extract**.
    
    The extraction can take a while depending on the file size.
8. When the status of your extraction request changes to Review Not Started, click the action menu next to your request and select **View**, or click **View** on the document extraction record page.
9. Review the extracted data in the Extracted Objects and Relations section.
    1. Use the search field to find specific extracted objects. Use the up and down arrows to navigate between matching results.
    2. To view all extracted objects, select the **All** tab. To view only the objects that require your review, select the **Needs Review** tab.
    3. Scroll through the list to view additional extracted objects and their relationships.
10. Map extracted data to an existing record.
    1. Select **Map extracted data to an existing record**.
    2. Click **Match Record**.
    3. In the Map to Record window, select a record from the suggested records or search for an existing record.
    4. Confirm your selection to map the extracted data to the selected record.
11. If needed, add or update the data, and save your changes.
12. After the status changes to Save Completed, select **View** from the action menu to view the summary of the created records.