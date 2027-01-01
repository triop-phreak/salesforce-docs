---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b663221b1a3cb17c9adffdab4c32e76f07925fb5e888008277a83099bf83e0c6
title: Create Templates for Document Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_create_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9e38541f1076d3cdbb5333fbe224d576014cc979d1e9b6c4fc8f6abe4acd3e
description: Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Templates for Document Types

Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1085e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1085e72 ">To create templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1085e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
2. Click **New Template**.
3. Enter a name for the template.
4. Enter an API name for the template.
    
    The API name is automatically filled based on the template name, and can be customized. Ensure that each template has a unique API name.
5. Select the document type that you want to associate with the document.
    
    If the template is to extract information from identity documents, select a document type that has the Identity Document form type.
6. Click **Upload File**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)
    
    Note
    
    - You can upload a maximum of five files at a time. The size of each file must be less than 5 MB and the file must be in the JPG, JPEG, PNG, or PDF format.
    - For printed documents, Intelligent Document Reader works with documents in English, Spanish, German, Italian, Portuguese, and French. Only English is supported for handwritten documents.
    - Intelligent Document Reader doesn’t extract data from Acrobat fillable fields in PDF files. To extract this data, convert the PDF file to a static or flat document by printing the file as a new PDF.
    - The Analyze ID API, which is used to extract data from identity documents, can extract data only from US driver licenses and passports.
    - If the queries API is enabled and you’ve created queries for the document type you’ve selected, then those queries are executed.
7. Click **Continue**.
    
    Intelligent Document Reader extracts the data of the document and stores it in document fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)
    
    Note For identity documents, key names are standardized within the response. For example, if your driver license says LIC# (license number) and passport says Passport No, Analyze ID response returns the standardized key as “Document ID” along with the raw key, such as LIC#. This standardization lets you easily combine information across many IDs that use different terms for the same concept.

You can now specify the objects and the object record types where you want to store the information for each type of incoming document.

#### See Also

- [_Amazon Textract Developer Guide:_ Analyzing Identity Documents](https://docs.aws.amazon.com/textract/latest/dg/how-it-works-identity.html)