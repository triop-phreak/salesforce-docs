---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9078cb12cf373d9e6f04f1408e472dba47cfef469e398ddfa185228f0ac2c85
title: Add Up Values in a Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_add_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f226c02b67574fa8bbae111c8543fd52343072a284e89bfe000adf5c750cbd1f
description: Use the sum element to add the numeric values in a table column.
products:
  - Consumer Goods
release: "264"
---
# Add Up Values in a Column

Use the sum element to add the numeric values in a table column.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To define a sum element, specify a table from the list object and the columns to be summed. Only the values specified in the body of the table are summed. Use numberFormat to specify the format to show the total value. For example, if `numberFormat="8.2"`, the total value is shown in decimal format allowing 8 digits before the decimal and 2 digits after the decimal.

The print engine sums only the actual values in the main table. The total value is rounded if numberFormat is specified for that column. The sum process ignores correlated data or any rounded values created by the numberFormat attribute.

In this example, 273.06 is the rounded value of the actual total value 273.0581.

  
| Product | Net Amount (actual value calculated from the order by Pricing Engine) | Net Amount (rounded values using numberFormat) |
| --- | --- | --- |
| AA | 119.8744 | 119.88 |
| BB | 119.8832 | 119.88 |
| CC | 27.9594 | 27.96 |
| DD | 5.3411 | 5.3 |
| Total | 273.0581 | 273.06 |

Creating a sum of sums isn’t supported. It’s the pricing engine that calculates the column values and populates the calculated data in the list object of an order. To create a sum of sums, define that behavior for the pricing engine in the appropriate business logic contract.

Make sure to review the number of columns in the table. If you specify a column value greater than or lower than the actual number of columns in the table, the sum is always 0. For example, if a table contains 6 columns and you specified col=”8” or col=”-2” (negative 2), then the sum is 0.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported attributes">
      <caption>Supported attributes</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18336e174">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18336e177">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18336e180">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18336e183">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e174 ">table</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e177 ">Name of the table containing the columns to sum.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e180 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e183 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e174 ">col</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e177 ">Column of the table to sum.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e180 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e183 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e174 ">numberFormat</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e177 ">
            <p>Format of a number. If this attribute is not specified, the actual sum value is
              shown. </p>
            <p style="margin-bottom:0;">For example, <code>numberFormat="8.2"</code>
              specifies the display format of the value containing 8 places before the decimal and
              2 after. If the actual total value is, for example - 10.1884, when
              numberFormat="4.1", the sum value is rounded to show 10.2.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e180 ">Number</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d18336e183 ">No</td>

        </tr>
      </tbody>
    </table>

## Sample Code

In this example, the print engine sums the values in columns 3 and 6 of the Order Items table and shows the individual total value in the Total table row. Based on the number format specified for column 6, its total value shows only two digits after the decimal.

```
<tr>
          <td colSpan="3" alignment="center">{{Labels::TotalId; defaultLabel=Total}}</td>
          <td alignment="right">
            <sum table="OrderItemsTable" col="3" />
          </td>
          <td colSpan="2" />
          <td alignment="right">
            <sum table="OrderItemsTable" col="6" numberFormat="8.2" />
          </td>
          <td />
</tr>
```

Sums all values in column 6 of the Order Items table:

```
<td alignment="right">
<sum table="OrderItemsTable" col="6" numberFormat="8.2" />
</td>
```

![Add column values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_add_column.png)