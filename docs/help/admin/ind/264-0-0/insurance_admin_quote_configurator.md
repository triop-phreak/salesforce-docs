---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3fb1bb36a364adb50db2889611fdb21d38b6dae84c96a2fb956ba396a67b801
title: Insurance Quote Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_quote_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_quote_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f3354c9b16beb44fde2895857dbdb4fb9fa596d1ff05172816b59f0d40cd81a
description: Internal users can use the Quote Configurator to quickly create and configure quotes.
products:
  - Insurance
release: "264"
---
# Insurance Quote Configurator

Internal users can use the Quote Configurator to quickly create and configure quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Create an Insurance Quote

Discover and price insurance products for your customers by using quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78917e86">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e86 ">To create quotes:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e86 ">Create on Quotes</td>
              </tr>
            </tbody>
          </table>

1. Create a quote.
    - On an opportunity, in the Quotes section, click **New Quote**.
    - On the Quotes tab, click **New Quote**.
2. Enter the quote details, such as the name, account, opportunity, and status.
3. If needed, select any custom fields that your admin enabled.
4. Save your changes.

## Configure an Insurance Quote

To configure a quote, add products and edit product configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78917e142">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e142 ">To configure a quote: </td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e142 ">
                  <p>Create Orders from Quotes</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Price and Tax Calculation for
                    Quoting</p>
                </td>
              </tr>
            </tbody>
          </table>

1. On the quote record page, click **Browse Catalogs**.
2. Select a price book, and then save your selection.
3. Select a product catalog, and then click **Next**.
4. Click **Add** on the product that you want to add to the quote.
5. After adding the products, click **Save Quote**.
6. Configure product details and calculate premiums.
    1. Click the gear icon next to **Add**.
    2. Enter the configuration details.
    3. To view pricing based on the product configuration details that you entered, click **Update Prices**.
    4. After configuring the product, click **Save & Exit**.
7. After configuring the product details for all products , click **Save Quote**.

## Modify Insurance Quote Line Items

Make changes to the line items on a quote by configuring the line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78917e248">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e248 ">To modify quote line items:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78917e248 ">
                  <p>Create Orders from Quotes</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Price and Tax Calulation for Quoting</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note You can't deep clone a Digital Insurance quote or order its quote line items by the product code.

1. On the quote record, on the Quote Line Items tab, select **Configure** from the list on the product or line item that you want to modify.
2. Make the changes.
3. To view pricing based on the product configuration details that you entered, click **Update Prices**.
4. Click **Save & Exit**.

#### See Also

- [View and Edit Quotes](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_quotes.htm&language=en_US)