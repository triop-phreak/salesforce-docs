---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbee5fdcd30d289765fe8f1fbd286801746bf24f681d43e23b31960ebeb94215
title: Configure Decimal Support for Unit-Level Prices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_decimal_support_for_unit_level_prices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_decimal_support_for_unit_level_prices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd932f7530645a18bc84bb4f20021070a1b33199bdaef51519dd2e3b9cb98d6f
description: Improve pricing accuracy by configuring up to six decimal places for unit-level rate and currency fields. Show precise values for unit prices, list prices, and discounts across product discovery, quote, and order pages. Standard summary and total fields retain their default decimal settings.
products:
  - Revenue Cloud
release: "264"
---
# Configure Decimal Support for Unit-Level Prices

Improve pricing accuracy by configuring up to six decimal places for unit-level rate and currency fields. Show precise values for unit prices, list prices, and discounts across product discovery, quote, and order pages. Standard summary and total fields retain their default decimal settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d240321e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e61 ">To configure decimal support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e61 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Revenue Settings, and then select Revenue Settings.
2. Turn on Decimal Places for Unit Price.
3. Enter the number of decimal places to show in unit-level price fields. The default is 2. Supported values are 2 through 6.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example :

How this setting works:

- Trailing zeros are removed: If a price doesn't need the extra decimal places, the system will not pad it with zeros. For example, 2.85 is shown as 2.85, not 2.8500000.
- Editing vs. Viewing: When you click a price field to edit it, you see the full, exact value stored in the database. When you click out (view mode), the system applies your decimal display setting.
- Nearest rounding rule: If the actual value in your database has more decimal places than your configured Decimal Value the shown number rounds to the nearest decimal (rounding up or down as appropriate).

How the prices appear when the Decimal Value is six.

How This Setting Works   
| Actual Value | Display Value | Explanation |
| --- | --- | --- |
| 88.12 | 88.12 | No trailing zeros: The system doesn't add extra zeros to reach six decimal places. |
| 88.1 | 88.10 | Minimum decimals enforced: The system requires a minimum of two decimal places, so a zero is added. |
| 88.123456 | 88.123456 | Exact match: The value has exactly six decimal places. |
| 88.1234567 | 88.123457 | Round up: The seventh decimal is seven, so the sixth decimal rounds up. |
| 88.1234564 | 88.123456 | Round down: The seventh decimal is four, so the sixth decimal remains the same. |

Here's a list of fields that support the extended decimal value for unit prices, list prices, and discounts across product discovery, quote, and order pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Fields">
        <caption>Supported Fields</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240321e235">Page</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240321e238">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Quote</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Applied Discount </li>

                <li>Applied Discount Amount </li>

                <li>Discount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Quote Line Group</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Discount </li>

                <li>Discount Amount </li>

                <li>Margin </li>

                <li>Margin Amount </li>

                <li>Unit Price Uplift</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Quote Line Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Discount (Amount) </li>

                <li>Discount (Percentage) </li>

                <li>List Price </li>

                <li>Margin Amount </li>

                <li>Net Unit Price </li>

                <li>Partner Discount Percent </li>

                <li>Partner Unit Price </li>

                <li>Unit Cost </li>

                <li>Sales Price </li>

                <li>Unit Price Uplift</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Order</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Applied Discount </li>

                <li>Applied Discount Amount </li>

                <li>Discount Percent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Order Item Group</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Discount </li>

                <li>Discount Amount </li>

                <li>Margin </li>

                <li>Margin Amount </li>

                <li>Unit Price Uplift</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e235 ">Order Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d240321e238 ">
              <ul>
                <li>Discount (Amount) </li>

                <li>Discount (Percentage) </li>

                <li>List Price </li>

                <li>Margin</li>

                <li>Margin Amount </li>

                <li>Gross Unit Price</li>

                <li>Net Unit Price </li>

                <li>Pro Forma Billing Period Amount </li>

                <li>Partner Unit Price </li>

                <li>Partner Discount Percent </li>

                <li>Unit Cost </li>

                <li>Reference Price </li>

                <li>Unit Price Uplift</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>