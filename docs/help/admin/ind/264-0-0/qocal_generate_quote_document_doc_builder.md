---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9d6f71b50b7ce645eb9082a3cc9c22050d32cc64c2b47432aed58d6c0197f5
title: Generate a Quote Document with Document Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_generate_quote_document_doc_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_generate_quote_document_doc_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a37b1637ac98bb2cc50d88f6b674788e0978de4e2748d03fe429c197b8e29d4
description: Preview, generate, and email quote PDFs from the quote page. Share details about completed work with your customers in real time.
products:
  - Revenue Cloud
release: "264"
---
# Generate a Quote Document with Document Builder

Preview, generate, and email quote PDFs from the quote page. Share details about completed work with your customers in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85130e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85130e69 ">To generate a quote PDF document:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85130e69 ">Document Builder User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Quote documents show all root products. They show only child products for which the Quote Visibility field isn't selected, is set to **Always**, or is set to **Quote Document Only**. See [Product Relationship Management in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_relationships.htm&type=5&language=en_US).

1. Go to a quote.
2. From ![Show more actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_chevron_down_icon.jpg), select **Generate PDF Document**.
3. Select **Preview PDF** to preview your quote document.
4. Review the details on the quote document, and then select **Create PDF**.
    
    You receive a notification when the PDF is ready.
5. On the quote record, go to the Related tab and scroll to the Quote PDFs section.
6. To view the PDF, select a quote document name in the list view.
7. To email the PDF to your customer, click ![Show more actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_chevron_down_icon.jpg)next to the quote document and select **Email PDF**.

The default quote template applies when a user generates a quote PDF unless the user selects an alternative template. To use a different default, create or update a quote template in Document Builder and assign it as the default during activation. Assigning a different default template replaces the previous default. Only one default quote template can be active in a Salesforce org at a time. For instructions, see [Create a Quote Template with Document Builder](https://help.salesforce.com/s/articleView?id=ind.qoc_document_builder_create_quote_templates.htm&language=en_US).