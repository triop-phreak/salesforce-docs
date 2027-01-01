---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f0502780569c1e544bec903b10438928e4342411415514fcb987e2a59bc7bd
title: Use Queries to Extract Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_extraction_using_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_extraction_using_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0287e16ab478c3be76b2fc949d85468652e7727b9ae834ea07de7bfcdfa63f69
description: Enable Amazon Textract Queries to extract information by using natural language queries.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Queries to Extract Information

Enable Amazon Textract Queries to extract information by using natural language queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1245e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1245e72 ">To create document types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1245e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note The Maximum Pages and Confidence Score Threshold fields in the global content extraction settings are available only in Health Cloud.

1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
2. In the Global Content Extraction Settings section, click **Edit Settings**.
3. Enter the maximum number of consecutive pages from the first page of a document that you want to send for content extraction at a time.
    
    The default value for Maximum Pages is 5. If a user selects pages that are already scanned, the pages aren’t counted against the limit.
4. Enable Amazon Textract Queries to extract information using natural language queries, with a limit of 200 characters.
5. Select the Document Type tab.
6. Click **New Document Type**.
7. Enter a name, select the Form Type, and add a description for the document type.
8. In the Queries section, add an entry containing an alias and a natural language query. The alias serves as a descriptive label displayed in the template, while the query defines the information you want to extract from documents.
    
    Each document type supports up to 15 unique queries.
9. Save your changes.
    
    The Edit Global Content Extraction Settings page opens.
10. Click **Save**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_tip.png)
    
    Tip
    
    - For extracting information from a document, the defined queries for that document type and other enabled Textract APIs (such as Forms and Analyze ID) are used.
    - When you create templates, make sure that all queries are unique because repeating queries causes failures during the extraction process.
    - When you create a template by using a document type with associated queries, those queries are run during data extraction and show their corresponding aliases as document fields.
    - Queries that fail to identify any values within the document aren't shown as fields in your template.
    - After a successful query execution, bounding boxes highlight the extracted values within the document, rather than the associated query labels.