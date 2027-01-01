---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8492d53b46b2dacb2380df931a3bf1e3282a5bf4046c25db4dab035494cb0032
title: Print a Table with Dynamic List Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_print_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_print_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0546db0ba3cbbcfb9e3c1c96286df0cc083e4697c0746279a23332135a194735
description: To print and display each item from a dynamic list like order items, use the <each> node.
products:
  - Consumer Goods
release: "264"
---
# Print a Table with Dynamic List Data

To print and display each item from a dynamic list like order items, use the <each> node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

You can use the `each` element to print the items of a list object iteratively. For each item of a list object, the table row is defined within the `each` element and is printed subsequently. For example, to print an order containing a list of order items - create an `each` node. The `each` node iterates over a certain datasource and a list object. For each list item or order item in the list, it appends the tr node for all items in the list, and in the output, all order items are printed in a table format.

The `each` element iterates based on the list object that is set in the `value` attribute andcreates the rows for a table using the `tr` and `td` elements. This attribute allows you to define the multiple variables that can be extracted from the same list object specified in the value attribute.

The supported attributes are:

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Unique name of each tag. | String | Yes |
| value | Contains a binding that resolves to a list object. | String | Yes |

The supported child elements are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64004e163">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64004e166">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64004e169">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e163 ">tr</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e166 ">Contains a table row node that serves as a template for each list item in the
            list object.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e169 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e163 ">filters</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e166 ">Filters the list items of the list object.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e169 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e163 ">orderCriteria</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e166 ">Sort the list items of the list object.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e169 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e163 ">correlation</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e166 ">
            <p>Points to another list object which is then correlated with the list that’s used
              in the <code>each</code> node.&nbsp;</p>
            <p>When there is correlated data, the calculation
              engine fetches additional information about price changes for each product and shown
              in the order table.</p>
            <p style="margin-bottom:0;">Ensure that the colspan value in the correlation row
              matches the total number of columns in the table. For example, if the table has four
              columns and the correlation row has only two columns, set the column span values so
              that their sum equals the total number of columns in the table.</p>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d64004e169 ">No</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Here, the `value` attribute of the each element references the macro path `{{Declarations::orderItems}} ( LO)` that has the required properties. The variables in the `td` element refers to the multiple properties that can be extracted from the same list item of `LoOrderItems`.

```
<!-- left out details for brevity -->
<Declarations>
    <DataDeclaration name="order" type="LuOrder" />
    <DataDeclaration name="orderer" type="LuOrderer" />
    <DataDeclaration name="recipient" type="LuRecipient" />
    <DataDeclaration name="orderItems" type="LoOrderItems" />
</Declarations>
<!--Trimmed code -->
<tbody>
    <each name="each1" value="{{Declarations::orderItems}}">
        <tr>
            <td>{{.id}}</td>
            <td italics="true">{{.name}}</td>
            <td>{{.unit}}</td>
            <td>{{.quantity}}</td>
            <td>{{.price; numberFormat=8.2}}</td>
            <td>{{.total}}</td>
            <td>{{.netTotal}}</td>
        </tr>
    </each>
</tbody>
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example In this example, the `each` node is defined to print the Empties report by using the data extracted from `loEmptiesForPrintout`. The `tr` element defines the data and the format that the print engine should apply and replicate for each row of data in `loEmptiesForPrintout` to print in the order.

```
<!-- Empties Table -->
<tbody>
    <each name="emptiesEach" value="{{Declarations::order.loEmptiesForPrintout}}">
        <orderCriteria>
            <orderCriterion fieldName="prdId" direction="ASC" />
        </orderCriteria>
        <tr>
            <td>{{.prdId}}</td>
            <td>{{.text1}}</td>
            <td alignment="right">{{.quantityDelivered}}</td>
            <td alignment="right">{{.quantityReturned}}</td>
            <td alignment="right">{{.totalQuantity}}</td>
            <td alignment="center">{{.taxClassification}}</td>
        </tr>
    </each>
    <tr>
        <td colSpan="4" alignment="right">{{Labels::SumEmptiesLabelId; defaultLabel=Total Empties}}</td>
        <td alignment="right">
            <sum table="EmptiesTable" col="4" />
        </td>
    </tr>
</tbody>
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Here, the value attribute of the `each` element references the macro path `{{Declarations::order.loPrintItems}}` that is a list object containing the print items for this order. So, for all the order values – for each of the entries – there is a row in this list object. The print engine prints the tr with a set of 8 cells and repeats the action for each row in the list order.

```
<tbody>
    <each name="itemsEach" value="{{Declarations::order.loPrintItems}}">
        <filters>
            <filter fieldName="quantity" value="0" operator="GT" compareMode="NUMBER" />
            <filter fieldName="movementDirection" value="In" operator="NE" />
        </filters>
        <orderCriteria>
            <orderCriterion fieldName="prdId" direction="ASC" compareMode="NUMBER" />
        </orderCriteria>
        <tr>
            <td>{{.prdId}}</td>
            <td>{{.text1}}</td>
            <td alignment="center">{{.quantityLogisticUnit; toggleId=DomPrdLogisticUnit; toggleField=shortText}}</td>
            <td alignment="right">{{.quantity}}</td>
            <td alignment="right">{{.basePriceReceipt; numberFormat=8.2}}</td>
            <td alignment="right">{{.grossValueReceipt; numberFormat=8.2}}</td>
            <td alignment="right">{{.valueReceipt; numberFormat=8.2}}</td>
            <td alignment="center">{{.taxClassification; toggleId=DomTaxClassification; toggleField=shortText}}</td>
        </tr>
        <correlation name="correlation1" value="{{Declarations::order.loSdoConditions}}" key="pKey" correlationKey="sdoItemPKey">
            <filters>
                <filter fieldName="sdoItemPKey" value=" " operator="NE" />
                <filter fieldName="cpIsPrintRelevant" value="1" operator="EQ" />
            </filters>
            <tr>
                </td>
                <td italics="true" colSpan="7">{{path=.text1}}    {{.conditionValue; numberFormat=8.2}}    {{.conditionResult; numberFormat=8.2}}</td>
            </tr>
        </correlation>
    </each>
</tbody>
```