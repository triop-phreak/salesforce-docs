---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a66f65d362cb355b6a43b7d4ad55e000b98a0ef6d5a28e72d82b4ec3cb972f1
title: Automate Patient Case Intake by Using Document AI for Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_disease_surveillance_automate_patient_case_intake_idp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_automate_patient_case_intake_idp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73dc40d50999e805a1512c6c0d26bee6a0d4e35372fcf93fd73918687943b8b
description: Extract data from a lab report using the Document Extraction Request object to create structured case records. Review and update the extracted information as needed to ensure accuracy and correct mapping to Health Cloud objects. Finally, save the records to support faster investigations and timely follow ups.
products:
  - Health
release: "264"
---
# Automate Patient Case Intake by Using Document AI for Health

Extract data from a lab report using the Document Extraction Request object to create structured case records. Review and update the extracted information as needed to ensure accuracy and correct mapping to Health Cloud objects. Finally, save the records to support faster investigations and timely follow ups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions of Health Cloud with Agentforce for Health Cloud
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47499e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47499e64 ">To use Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47499e64 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Data Cloud User permission set</p>
              <p>AND</p>
              <p>Disease Surveillance permission set</p>
              <p>AND</p>
              <p>Document AI permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud AI Assistive Agent</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Document Extraction Request**.
2. Click **Extract Document**.
3. Click **Upload Files**, and upload the lab report that you want to extract data from. Then, click **Done**.
    
    To extract a file that is already in Amazon S3, select the file from the Amazon S3 folder instead of uploading it. Your admin completes [External File Storage with Amazon S3 for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_external_file_storage_amazon_s3.htm&release=264.0.0&type=5 "Connect Amazon Simple Storage Service (S3) to Salesforce to manage high-volume files without leaving the Salesforce platform. Healthcare organizations can access, search, stream, and attach files directly within Health Cloud to meet strict compliance and storage requirements.") first.
4. From the recently uploaded files, select the file that you uploaded, and click **Next**.
5. In Select Pages section, select **All** to extract every page, or select **Custom** and enter the range of pages to extract in the Page Selection field, for example, 1-5.
    
    Document AI for Health processes up to 20 pages in each extraction. For a longer file, enter a page range of 20 pages or fewer. For file size, page, and API limits, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).
6. On Review Extraction Configuration, under Review Template Type, click **Auto-Identify**.
    
    Document AI compares the file with the active extraction templates and fills Template Type. Your admin must turn on Auto-Identify Templates before this button can match a template. To choose Patient Case Intake yourself, select it from **Template Type**.
7. Review the Records to Extract section to make sure all required fields are selected for extraction.
    
    This section lists the objects to map the extracted data to, such as Case, Account, Health Condition, and Diagnostic Summary.
8. Click **Extract**.
    
    Extraction can take a while depending on the file size.
9. After the status changes to Review Not Started, click the action menu next to your extraction request and select **View**, or click **View** on the document extraction record page.
10. Review the extracted data in the Extracted Objects and Relations section.
    1. Use the search field to find specific extracted objects. Use the up and down arrows to navigate between matching results.
    2. To view all extracted objects, select the **All** tab. To view only the objects that require your review, select the **Needs Review** tab.
    3. Scroll through the list to view additional extracted objects and their relationships.
11. Map extracted data to an existing record.
    1. Select **Map extracted data to an existing record**.
    2. Click **Match Record**.
    3. In the Map to Record window, select a record from the suggested records or search for an existing record.
    4. Confirm your selection to map the extracted data to the selected record.
12. If needed, add or update the data, and save your changes.
13. After the status changes to Save Completed, click the dropdown next to your extraction request, and select **View** to see the summary of the created records.
    
    A public health case is created from the lab report extraction. Review the case details in the Summary section.
14. If a document extraction request fails, on the Document Extraction Request record page, click **Review Errors** to view the error details.