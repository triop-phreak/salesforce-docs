---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70d42475c525b54f368e5cc78080caaa3d4d943201c93e70fd56a336d9d4a4a
title: Set Up Quote Line Items Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_quote_line_item_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_quote_line_item_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbd21e40f5ee801fd532257809bfb157aceb227434ef50ae8ae141c3f089a1f3
description: Turn on the Import Quote Line Items setting and create a Data Processing Engine definition to perform bulk quote creation from CSV files.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Quote Line Items Import

Turn on the Import Quote Line Items setting and create a Data Processing Engine definition to perform bulk quote creation from CSV files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Turn On Import Quote Line Items

Before you begin, perform these actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23694e101">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23694e101 ">To turn on the Import Quote Line Items setting:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23694e101 ">Advanced CSV Data Import permission set</td>

            </tr>
          </tbody>
        </table>

- On the Revenue Settings page:
    - Turn on Enable Groups in quotes and orders.
    - Turn off Hide Price Refresh Notification.
- [Add product codes to all products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US) intended for import.

1. In Setup, find and select **Revenue Settings**.
2. Turn on Import Quote Line Items.
    
    The Import Lines button now appears on quote pages.
3. In the Flow for Importing Quote Line Items field, enter the API name of the flow that processes the imported quote line items.
    - To use the predefined flow, keep the default value, transactionManagement\_\_ImpQuotLineItm.
    - To use a custom flow, enter your specific flow API name.
    - The flow opens when a user clicks **Import Lines**.

### Create and Set Up a Data Processing Engine Definition

Create a Data Processing Engine definition to process CSV data and create quote line items. Revenue Cloud provides templates based on organization type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23694e213">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23694e213 ">To create a Data Processing Engine definition:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23694e213 ">
                  <p>Customize Application</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Modify All Data</p>
                </td>

              </tr>
            </tbody>
          </table>

Revenue Cloud provides these Data Processing Engine definition templates.

  
| Org Type | Name | API Name |
| --- | --- | --- |
| Single-currency | Create Quote Line Items from a CSV File | CreateQuoteLineItemsFromCSV |
| Multicurrency | Create Quote Line Items from a CSV File in Multi-Currency Orgs | CreateQuoteLineItemsWithCurrencyFromCSV |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note These definitions use the Core execution platform type and don’t open in the Data Processing Engine builder. To learn how to edit these definitions, see [Customize Data Processing Engine Definitions for Quote Line Item Imports](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_create_custom_dpe_definition.htm&release=264.0.0&type=5 "Modify the Data Processing Engine definition if you want users to import custom fields. Transaction Management uses this definition to process quote line items after a user uploads a CSV file.") .

1. In Setup, find and select **Data Processing Engine**.
2. Next to the preferred template, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) and select **Save As**.
3. Enter a name, API name, and description, and save your changes.
4. Next to your new definition, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) and select **Activate**.
5. In Setup, find and select **Revenue Settings**.
6. Select your activated definition from the Data Processing Engine Definition for Importing Quote Line Items dropdown.
7. Test the definition by performing a [quote line item import](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_import_lines_csv.htm&release=264.0.0&type=5 "Create quotes faster by importing quote line items from CSV files. After the import completes, configure the products and view the prices.").

After you complete the setup:

- Monitor import status by using [Monitor Workflow Services](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor.htm&type=5&language=en_US).
- [Extend the import functionality](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_extend_functionality.htm&release=264.0.0&type=5 "The default import setup supports data entry for standard, commonly used fields. Customize the import process to meet unique business requirements by adding custom fields, modifying the import flow, or changing the processing logic.") to support more requirements, such as custom fields.