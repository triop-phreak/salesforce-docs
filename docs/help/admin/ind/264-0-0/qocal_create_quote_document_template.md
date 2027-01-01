---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dce338faa0130d8b9ee88a27fdfbc7200232040cda5c95c8bf8dafc14b38c59
title: Create a Quote Template with Document Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_quote_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_quote_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b17eb53c1645867c7024f9bf0b781c91d3a6dec543da621ae2301622a5c1d07
description: Design a template that defines how information appears in quote documents. Use the template to generate customized quotes for your customers. Start with the default quote template or a blank template, and add standard Document Builder components that contain relevant quote details.
products:
  - Revenue Cloud
release: "264"
---
# Create a Quote Template with Document Builder

Design a template that defines how information appears in quote documents. Use the template to generate customized quotes for your customers. Start with the default quote template or a blank template, and add standard Document Builder components that contain relevant quote details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75359e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75359e69 ">To create a quote document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75359e69 ">Document Builder User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Builder, and then select **Document Builder**.
2. Select **New Template**.
3. Enter a label for the template, select **Quote**, and then select **Next**.
4. Select the default quote template or a blank template as the starting point, and then select **Done**.
    
    The default quote template contains account and contact details, quote line items, and acceptance details.
5. Design the layout by using Template Builder and the standard components.
6. Save the template, and then select **Activate**.
    
    During activation, you can assign the template as the Salesforce org default. The default template applies when a user generates a quote PDF unless the user selects an alternative template.
    
    ![Example of a configured quote document using the default quote template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_quote_default_template.png)

Standard components populate quote document templates with data from your quote.

- Company Details: Captures your customer's company details in the quote document.
- Quote Line Items: Shows a table with quantity and price details for quote line items. The table organizes quote line items into a hierarchy. You can't customize the fields shown in the table.
- Grid: Provides a structural layout for document content.
- Image and Image Gallery: Insert visual elements into the template.
- Page Numbers: Adds page numbers to the document.
- Related Record Table: Shows data from records that are related to the quote.
- Rich Text: Provides custom-formatted text blocks.
- Signature: Captures a text-based or manually drawn signature on the web or in the Salesforce mobile app. This component is available for quotes only in FSL-enabled Salesforce orgs.