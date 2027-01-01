---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1cdc6a3a97b9ded34b8b9f88a855ec7091255f24bd6ca19eb090e884f8cc795
title: Table Cell
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_td.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_td.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 603f8f77f6910446af817f46c5bc7bb6f29ae795b32f5d9237ae3b3449e19bda
description: Define a standard cell for data in a table. Adjust the settings to stretch the cell horizontally across columns or vertically across rows to customize your layout.
products:
  - Consumer Goods
release: "264"
---
# Table Cell

Define a standard cell for data in a table. Adjust the settings to stretch the cell horizontally across columns or vertically across rows to customize your layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The attributes supported by the `td` element are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28595e70">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28595e73">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28595e76">Values / Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28595e79">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">colSpan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">
              <p style="margin-bottom:0;">Defines the number of columns a cell should span.</p>
            </td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">rowSpan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">Defines the number of rows a cell should span.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">bold</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">Shows text in <strong>bold</strong> face.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">italics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">Displays a text in <em>italic</em>.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">alignment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">Aligns the intended text to the left, or to the right, or to the
              center.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e70 ">width</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e73 ">Defines the width of a table cell. This attributes applies only for the table
              element which does not declare the thead element. If the width is specified for
              several tr and td nodes within the tbody element, the width of the first tr node is
              considered and the width of the remaining nodes is ignored.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e76 ">auto or a positive integer</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28595e79 ">No</td>

          </tr>
        </tbody>
      </table>

The `td` element can contain these elements:

- text
- img
- pageNumber

## Sample Code

```
<td width="300" alignment="center" rowSpan="6">
  <pageNumber/>
  <img src="{{Declarations::myImageName}}" width="100"/>              
</td>
<td width="150" alignment="left" bold="true">{{Declarations::salesOrg.text}}              
</td>
```

## colSpan

Use the `colSpan` attribute to define the number of columns a cell should horizontally span. This attribute allows a single table cell to merge the width of more than one cell or column. The value specified in the `colSpan` attribute refers the number of cell it should span. You can use the `colSpan` attribute only within the `td` and the `th` elements.

Define the `colSpan` attribute to let a cell span multiple columns in a table. This attribute combines the width of more than one cell or column into a single cell. The value set in `colSpan` tells you how many columns the cell will cover. You can use `colSpan` only with the table data (td) and table header (th) elements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

Ensure that the `colspan` value in the `correlation` row matches the total number of columns in the table. For example, if the table has four columns and the correlation row has only two columns, set the column span values so that their sum equals the total number of columns in the table.

For example, when you specify the `colSpan` attribute as 4, the data cell merges the 4 cells in column wise.

```
<correlation name="correlation1" value="{{Declarations::order.loSdoConditions}}" key="pKey" correlationKey="sdoItemPKey">
            <filters>
              <filter fieldName="sdoItemPKey" value=" " operator="NE"/>
              <filter fieldName="cpIsPrintRelevant" value="1" operator="EQ"/>
            </filters>
            <tr>
              </td>
              <td italics="true" colSpan="7">{{path=.text1}} {{.conditionValue; numberFormat=8.2}} {{.conditionResult; numberFormat=8.2}}</td>
            </tr>
</correlation>
```

## rowSpan

The `rowSpan` attribute defines the number of row a cell should vertically span. This attribute allows a single table cell to merge the height of more than one cell or row. The value specified in the `rowSpan` attribute refers the number of cell it should span. You can use the `rowSpan` attribute only within the `td` and the `th` elements.

Use the `rowSpan` attribute to set how many rows a table cell should cover vertically. Additionally, you can merge a single cell across multiple rows. The value in the `rowSpan` attribute shows how many rows the cell will span. You can only add the `rowSpan` attribute to table data (td) or table header (th) elements.

In this sample code, an image is inserted into the table by merging the 6 cells in row wise.

```
<table name="ManufacturerTable" dontBreakRows="false">
      <tbody>
        <tr>
          <td width="260" alignment="center" rowSpan="6">
            <img src="{{Declarations::myImageName}}" width="100" />
          </td>
          <td width="100" />
          <td width="130" alignment="left" bold="true">{{Declarations::salesOrg.text}}</td>
        </tr>
        <tr>
          <td alignment="right">{{Labels::AddressId; defaultLabel=Address:}}</td>
          <td>{{Declarations::salesOrg.houseNumber}} {{Declarations::salesOrg.street}}     
{{Declarations::salesOrg.zipCode}} {{Declarations::salesOrg.city}}</td>
        </tr>
        <tr>
          <td alignment="right">{{Labels::PhoneId; defaultLabel=Phone:}}</td>
          <td>{{Declarations::salesOrg.phone1}}</td>
        </tr>
        <tr>
          <td alignment="right">{{Labels::FaxId; defaultLabel=Fax:}}</td>
          <td>{{Declarations::salesOrg.fax1}}</td>
        </tr>
        <tr>
          <td alignment="right">{{Labels::TINId; defaultLabel=Tax Id:}}</td>
          <td>{{Declarations::salesOrg.taxJurisdictionCode}}</td>
        </tr>
        <tr>
          <td alignment="right">{{Labels::BankAccId; defaultLabel=Bank Account:}}</td>
          <td>{{Declarations::salesOrg.accountNumber}}</td>
        </tr>
      </tbody>
</table>
```