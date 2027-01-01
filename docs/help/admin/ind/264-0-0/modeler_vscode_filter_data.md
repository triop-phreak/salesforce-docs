---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c085a956147f5aabaabac71734275c07afff438203a1cd18ec65ecd40fdee732
title: Data Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_filter_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_filter_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef76c827a62c3a9331e1acbaa8994b1a92527b17e73011b84e48195cf927524
description: Use the filters element to filter the List Items (LI) of the List Object (LO).
products:
  - Consumer Goods
release: "264"
---
# Data Filter

Use the filters element to filter the List Items (LI) of the List Object (LO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

You can define more than one filter and apply them together. This element can contain a child element, filter.

To print the returns in an order, filter the returns by using the In type of Movement Direction. For this, create an each node for order.loPrintItems and define the filter criteria.

```
<table tableLayout="lightHorizontalLinesMainItemsOnly" name="ReturnsTable">
<thead>
<tr>
<th width="75">{{Labels::PrdNumberId; defaultLabel=No.}}</th>
<th width="*">{{Labels::TextId; defaultLabel=Product}}</th>
<th width="25" alignment="center">{{Labels::UnitId; defaultLabel=Unit}}</th>
<th width="25" alignment="center">{{Labels::QuantityId; defaultLabel=Qty}}</th>
<th width="40" alignment="center">{{Labels::UnitPriceId; defaultLabel=Unit Price}}</th>
<th width="48" alignment="center">{{Labels::FullAmountId; defaultLabel=Full Amount}}</th>
<th width="48" alignment="center">{{Labels::NettoAmountId; defaultLabel=Net. Amount}}</th>
<th width="18" alignment="center">{{Labels::TaxClassificationId; defaultLabel=T}}</th>
</tr>
</thead>
<tbody>
<each name="ReturnEach" value="{{Declarations::order.loPrintItems}}">
<filters>
<filter fieldName="quantity" value="0" operator="GT" compareMode="NUMBER" />
<filter fieldName="movementDirection" value="In" operator="EQ" />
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
<correlation name="correlation2" value="{{Declarations::order.loSdoConditions}}" key="pKey" correlationKey="sdoItemPKey">
<filters>
<filter fieldName="sdoItemPKey" value=" " operator="NE"
```

The supported attributes are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62003e75">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62003e78">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62003e81">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62003e84">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e75 ">fieldName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e78 ">Name of the LI field of the LO to filter.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e81 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e84 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e75 ">operator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e78 ">
            <p>Supported values are:</p>
            <ul>
              <li>EQ - equal</li>
              <li>NE - not equal</li>
              <li>LT - less than</li>
              <li>LE - less than or equal</li>
              <li>GT - greater than</li>
              <li>GE - greater than or equal</li>
            </ul>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e81 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e84 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e75 ">value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e78 ">Literal value to filter.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e81 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e84 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e75 ">compareMode</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e78 ">
            <p>Converts LI field values and literal value to string or number for
              filtering.&nbsp;Default is STRING. Supported values are:</p>
            <ul>
              <li>STRING</li>
              <li>NUMBER</li>
            </ul>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e81 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d62003e84 ">Yes</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example This example defines the filter for a listObject in the print layout where the value in Quantity is greater than 0, and the value of Movement Direction is other than In:

```
<filters>
<filter fieldName="quantity" value="0" operator="GT" compareMode="NUMBER" />
<filter fieldName="movementDirection" value="In" operator="NE" />
</filters>
```