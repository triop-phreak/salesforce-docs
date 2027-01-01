---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af13583ed0ec41e70a859ee9f6ab58d1cf321e1f389df06eaf89645bbd392e29
title: Create Document Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_create_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 382a474eb03e19de677a3e477b5fdc4b1647ebcf36d9385cc7d961ee54a4ba6d
description: Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Document Types

Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2564e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2564e72 ">To create document types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2564e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
2. Click **New Document Type**.
3. Enter a label and API name for the document type.
    
    The API name is automatically filled based on the label and can be customized. Ensure that each document type has a unique API name.
4. Ensure that the Is Active checkbox is selected.
5. Enter a description for the document type.
6. If you’re creating a document type for identity documents, select **Identity Document** as the form type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)
    
    Note After you create a document type with a form type, you can’t change the form type.
7. Save your changes.
    
    You can also create document types within Intelligent Document Reader.
    
    1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
    2. In the Global Content Extraction Settings section, click **Edit Settings**.
    3. Select the Document Type tab.
    4. Click **New Document Type**.
    5. Enter a name, select the Form Type, and add a description for the document type.
        
        If queries are enabled, add your queries for the document type.
    6. Save your changes.
        
        The Edit Global Content Extraction Settings page opens.
    7. Click **Save**.