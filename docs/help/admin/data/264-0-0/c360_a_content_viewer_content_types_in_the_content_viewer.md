---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e1422e930eb627e4e63ecb509974d88fef1449fb365dbcec257fadaea264318
title: Content Types in the Content Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_content_types_in_the_content_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_content_types_in_the_content_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a02d0c13355e9e40d44e276a9ee74cab3dd01801e5803778eb233e3ee1f86c
description: The Content Viewer shows harmonized Salesforce Knowledge articles, harmonized unstructured content, and supported PDFs. Layout, styling, and rich-content behavior differ from the original source.
products:
  - Data 360
release: "264"
---
# Content Types in the Content Viewer

The Content Viewer shows harmonized Salesforce Knowledge articles, harmonized unstructured content, and supported PDFs. Layout, styling, and rich-content behavior differ from the original source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d143400e67">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143400e67 ">To refresh a data graph:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143400e67 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Harmonized Salesforce Knowledge

The Content Viewer shows only harmonized Salesforce Knowledge articles. It displays each article in its configured Knowledge layout, or in the fallback layout if the article has no configured layout. The layout object fields used and their order determine what users see.

A field appears in the Content Viewer only if it passes all three stages:

- **Ingestion:** The Salesforce CRM connector data stream includes the field.
- **Harmonization:** The harmonization configuration maps the field to a data model object (DMO).
- **Display:** The Knowledge layout or fallback layout includes the field, and the user has access to it.

If the field is missing at any stage, it doesn't appear in the article. The Content Viewer doesn’t show an error. You can also harmonize Salesforce Knowledge attachments. After Data 360 ingests and harmonizes an attachment, the Content Viewer shows it with its article or as separate harmonized content.

## Harmonized Unstructured Content

The Content Viewer shows unstructured content that you ingest and harmonize through a supported connector. Supported sources include GitHub, Google Drive, Guru, Microsoft SharePoint, and web crawlers. For details, see [Configure Harmonization for Unstructured Content](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&type=5&language=en_US) and [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5&language=en_US).

When you configure AI enrichment, the Content Viewer also shows AI-generated summaries and questions and answers for eligible unstructured content. AI enrichment doesn't support harmonized Salesforce Knowledge articles.

![The Content Viewer showing an unstructured content article titled Respond to Disputes. The article body appears on the left, with an Open Source link under the title. An In this article table of contents with section links appears on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_unstructured.png)

## PDF Content

The Content Viewer also shows PDFs but it opens in a PDF-specific viewer with navigation controls for PDF files. Rendering and highlighting differ from the standard Content Viewer.

For known content-type and rendering limitations, see [Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&type=5&language=en_US).

![The Content Viewer in Data Cloud showing a PDF titled Dispute evidence best practices. The viewer toolbar at the top has page navigation, a zoom control, and a Find in Document field. The first page of the PDF appears below.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_pdf.png)

#### See Also

- [_Salesforce Help_: Configure Harmonization for Unstructured Content](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_content_harmonization.htm&release=264.0.0&type=5 "Use this workflow to create an unstructured content harmonization configuration for Data 360 content. The content must be ingested with a supported connector.")
- [_Salesforce Help_: Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&release=264.0.0&type=5 "Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.")