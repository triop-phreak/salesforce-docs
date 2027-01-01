---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b259860088007e5176e607812da4a7deb2c1a7f889fc7422cd5850b9daffb040
title: Configure Document Schema for Integrated Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_bm_ia_configure_document_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_configure_document_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 162a5cc3f128a0c33b3ca73f9250f154d2b471c90e561a0774e3bd16b711e6b0
description: Create a document schema configuration that defines the fields and tables Unstructured Document Processing (UDP) extracts from the uploaded documents.
products:
  - Public Sector
release: "264"
---
# Configure Document Schema for Integrated Application

Create a document schema configuration that defines the fields and tables Unstructured Document Processing (UDP) extracts from the uploaded documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107174e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107174e63 ">To configure schema configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107174e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The document schema configuration defines the fields and tables that UDP extracts from the uploaded documents. For each field, enter a Name and an API Name.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important

Use the schema configuration details and API names provided in this section only if you’re using the default Omniscripts. For custom solutions, define your own field names and configurations.

1. From the App Launcher, find and open **Process Content**, and then select **Document AI**.
2. Click **New**.
3. Select **Without a Source Object**, select **Create Manually**, and then click **Next**.
4. On the Fields tab, click **Add Field**.
5. Enter these document schema name details.
    - Name: Head Of Household Details
    - API Name: IE\_Head\_Of\_Household\_Details
6. Click **Add**.
7. To extract and prefill data from a document to Omniscript fields, map the schema field names to the API names of the Omniscript fields.
    1. Open the Omniscript and then click the **Set Values** action.
    2. In the Household Application Omniscript, click the **Set Multi Doc Upload Properties** action.
        
        The action name may vary for each Omniscript where you need to change the mappings.
    3. Click **Edit as JSON**.
    4. Define the field mapping.
        
        Here's a sample mapping for the Household Application Omniscript:
        
        ```
        "HoHFieldNameMapping": {
          "First Name": "FirstName",
          "Last Name": "LastName",
          "Middle Name": "MiddleName",
          "Gender": "Gender",
          "Date of Birth": "DateOfBirth",
          "Phone Number": "PhoneNumber",
          "Email": "Email",
          "Nationality": "Nationality",
          "Social Security Number": "SocialSecurityNumber",
          "Ethnicity": "Ethnicity",
          "Preferred Communication Method": "PreferredCommunicationMethod",
          "Home Address": "HomeAddress",
          "Mailing Address": "MailingAddress"
        }
        ```
8. Repeat the steps to configure the document schema for the different stages. Define the fields you want to extract data from the uploaded documents.
    
    - Members
    - Income
    - Expenses
    - Assets
    - LIHEAP
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important
    
    The API names of the default document schema should match the names in this table.
    
     
    | Purpose | API Name |
    | --- | --- |
    | Household Members ID Proof | IE\_Member\_Details |
    | Income Proof | IE\_Member\_Income\_Details |
    | Expense Proof | IE\_Member\_Expense\_Details |
    | Assets Proof | IE\_Member\_Asset\_Details |
    | LIHEAP Energy Bill Proof | IE\_LIHEAP\_Energy\_Bill\_Details |