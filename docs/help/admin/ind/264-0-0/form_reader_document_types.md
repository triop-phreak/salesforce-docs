---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd0e4087ffe0015b4c1491b1146e41dd8cfe43907024ae9b5c3f8270894fd39
title: Create Document Types and Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/form_reader_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.form_reader_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb3e8daabb66a6e9030d6c0d4e7b7eb125001760b5eea048a2ca7bd5c32112f9
description: Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents. Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Document Types and Templates

Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents. Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Health Cloud, and Public Sector Solutions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Form Reader is available for an additional cost with the Intelligent Form Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291e66 ">To create document types and templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291e66 ">
              <p style="margin-bottom:0;">System Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a document type.
    1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
    2. Click **New Document Type**.
    3. Enter a label for the document type.
    4. Enter an API name for the document type.
        
        The API name is automatically filled based on the label, and can be customized. Ensure that each document type has a unique API name.
    5. Ensure that the Is Active checkbox selected.
    6. Enter a description for the document type.
    7. If you’re creating a document type for identity documents, select **Identity Document** as the form type.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
        
        Note After you create a document type with a form type, you can’t change the form type.
    8. Save your changes.
2. Create a template for each document type.
    
    1. From Setup, in the Quick Find box, enter Intelligent Form Reader, and then select **Intelligent Form Reader**.
    2. Click **New Template**.
    3. Enter a name for the template.
    4. Enter an API name for the template.
        
        The API name is automatically filled based on the template name, and can be customized. Ensure that each template has a unique API name.
    5. Select the document type that you want to associate with the document.
        
        If the template is to extract information from identity documents, select a document type that has the Identity Document form type.
    6. To upload the required document, click **Upload File**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
        
        Note
        
        - You can upload a maximum of five files at a time. The size of each file must be less than 5 MB and the file must be in the JPG, JPEG, PNG, or PDF format.
        - For printed documents, Intelligent Form Reader works with documents in English, Spanish, German, Italian, Portuguese, and French. Only English is supported for handwritten documents.
        - Intelligent Form Reader doesn’t extract data from Acrobat fillable fields in PDF files. To extract this data, convert the PDF file to a static or flat document by printing the file as a new PDF.
        - The Analyze ID API, which is used to extract data from identity documents, can extract data only from US driver licenses and passports.
    7. Click **Continue**.
    
    Intelligent Form Reader extracts data from the uploaded document and stores it in document fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
    
    Note For identity documents, key names are standardized within the response. For example, if your driver license says LIC# (license number) and passport says Passport No, Analyze ID response returns the standardized key as “Document ID” along with the raw key, such as LIC#. This standardization lets you easily combine information across many IDs that use different terms for the same concept.

You can now specify the objects and the object record types where you want to store the information for each type of incoming document.