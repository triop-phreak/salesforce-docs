---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 965487e08f7f57a3195abf952b14c435f1c941e55c79762453766ce19d18c98b
title: Configure Global Content Extraction Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_configure_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_configure_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 539116f4649546f00404213b13e6dbc184d69c0da133e720c833f8653bf0d996
description: Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents. Enable Amazon Textract Tables to extract information from tables. Enable Amazon Textract Queries to extract information using natural language queries.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Global Content Extraction Settings

Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents. Enable Amazon Textract Tables to extract information from tables. Enable Amazon Textract Queries to extract information using natural language queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d442e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d442e72 ">To edit Intelligent Document Reader settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d442e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note The Maximum Pages and Confidence Score Threshold fields in the global content extraction settings are available only in Health Cloud.

1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
2. In the Global Content Extraction Settings section, click **Edit Settings**.
3. Enter the maximum number of consecutive pages from the first page of a document that you want to send for content extraction at a time.
    
    The default value for Maximum Pages is 5. If a user selects pages that are already scanned, the pages aren’t counted against the limit.
4. To indicate the reliability of data in a document, enter a number from 0 to 100 as the confidence score threshold. You can enter up to two decimal places.
    
    When users create a record, fields that score below the threshold are highlighted.
5. To extract information from identity documents, enable Amazon Textract Analyze ID.
    
    The AnalyzeID API is used to extract information from identity documents.
6. To extract tabular information from the documents, enable Amazon Textract Tables.
7. To extract information using the natural language queries, use Amazon Textract Queries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note The extraction process proceeds in sequential order. If you upload a 25-page document with a maximum page limit set to 20, only the first 20 pages are extracted.