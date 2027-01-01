---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58794ddbf835edc7bd0b39363d53de7dfdac61559873b8df397aaed14d4dc46a
title: Create a Disease Surveillance Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_disease_surveillance_create_disease_surveillance_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_create_disease_surveillance_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78995cd94deba7c9dba969cfffd8be038776cc035f85ca6cf2d9167a1febc636
description: Import disease definitions from PDF files published by health authorities, extract the key details, and review the populated information for accuracy. Save the extracted information to create structured disease definition records and build an up-to-date catalog that aligns with your organization's needs.
products:
  - Health
release: "264"
---
# Create a Disease Surveillance Catalog

Import disease definitions from PDF files published by health authorities, extract the key details, and review the populated information for accuracy. Save the extracted information to create structured disease definition records and build an up-to-date catalog that aligns with your organization's needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123235e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123235e68 ">To use Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123235e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Data Cloud User permission
                set</p>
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

1. From the App Launcher, find and select **Document Extraction Request**.
2. Click **Extract Document**.
3. Click **Upload Files**, and upload the disease definition PDF file. Then, click **Done**.
4. From the list of recently uploaded files, select the file that you uploaded, and click **Next**.
5. In Select Pages section, select **All** to extract every page, or select **Custom** and enter the range of pages to extract in the Page Selection field, for example, 1-5.
    
    Document AI for Health processes up to 20 pages in each extraction. For a longer file, enter a page range of 20 pages or fewer. For file size, page, and API limits, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).
6. Select **Disease Definition** as the use case type.
7. Review the Records to Extract section to confirm that all required fields are selected for extraction.
8. Click **Extract**.
    
    The extraction can take a while depending on the file size.
9. When the status of your extraction request changes to Review Not Started, click the action menu next to your request and select **View**.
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
13. After the status changes to Save Completed, select **View** from the action menu to view the summary of the created records.
    
    A Disease Definition record is created from the extraction. You can find the catalog in the Disease Definition object.
14. If a document extraction request fails, on the Document Extraction Request record page, click **Review Errors** to view the error details.