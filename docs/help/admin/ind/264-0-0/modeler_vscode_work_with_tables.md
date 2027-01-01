---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e7732466cb5db37a264f5d2f51c0afe4c8e82b036c2814860a20681cd502d2e
title: Work with Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_work_with_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_work_with_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be9b96a561ecf56b86179818f4579b7000e6e09ca789743110808436eee6d6ee
description: Use tables to structure data and define the layout in the PDF. Define tables with the normal XHTML tags such as, table, tr, th, and td.
products:
  - Consumer Goods
release: "264"
---
# Work with Tables

Use tables to structure data and define the layout in the PDF. Define tables with the normal XHTML tags such as, table, tr, th, and td.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Use bold, italics, and text alignment in the th and td tags to style the contents of cells. Define the table layout using one of these attributes:

- `noBorders`
- `headerLineOnly`
- `lightHorizontalLines`
- `lightHorizontalLinesMainItemsOnly`

Use `dontBreakRows` to insert a row to break across multiple pages. The default value is true.

```
<table name="ImageTable"tableLayout="noBorders">
      <thead>
        <tr>
          <th width="*" alignment="center"></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td alignment="right">
            <img src="{{Declarations::myImageName}}" width="100" />
          </td>
        </tr>
      </tbody>
    </table>
```

You can use `colSpan` and `rowSpan` in the `td` and `th` elements.

The table element supports these child elements:

- `thead` - creates a header row in a table and has to be defined prior to the tbody element. This element does not support any attribute and it can contain a child element, `tr`.
- `tbody` - groups the content in a table. This element does not support any attribute. It can contain a child element, `tr`.
    
    ```
    <tbody>
            <tr>
              <td></td>
              <td alignment="right">{{Labels::TotalPrdId; defaultLabel=Total Products and Other Items}}</td>
              <td alignment="right">{{Declarations::header.totalValueReceipt; numberFormat=8.2}} {{Declarations::header.currency}}</td>
            </tr>
            <tr>
              <td></td>
              <td bold="true" alignment="right">{{Labels::TotalAmountId; defaultLabel=Total Amount}}</td>
              <td bold="true" alignment="right">{{Declarations::header.grossTotalValueReceipt; numberFormat=8.2}} {{Declarations::header.currency}}</td>
            </tr>
          </tbody>
    ```

Use the `tr` element to define a row in a table.

- **[Add Up Values in a Column](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_values.htm&release=264.0.0&type=5)**  
    Use the sum element to add the numeric values in a table column.
- **[Print a Table with Dynamic List Data](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_print_table.htm&release=264.0.0&type=5)**  
    To print and display each item from a dynamic list like order items, use the <each> node.
- **[Data Filter](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_filter_data.htm&release=264.0.0&type=5)**  
    Use the filters element to filter the List Items (LI) of the List Object (LO).
- **[Joining List Objects](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_join_list_object.htm&release=264.0.0&type=5)**  
    You can use correlation in reports where you need to print additional information in a list, using information from two lists.
- **[Data Sorting in Ascending or Descending Order](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sort_data.htm&release=264.0.0&type=5)**  
    The orderCriteria sorts the List Item (LI) of a List Object (LO).
- **[Visibility Settings of Elements](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_manage_visibility.htm&release=264.0.0&type=5)**  
    Create a group of elements to show or hide those elements based on visibility conditions and bindings.