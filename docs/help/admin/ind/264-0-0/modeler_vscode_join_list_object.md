---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f513a0df69d00776bbfef204f4e243fe417fb8ab8af9a3d3cc98709bf81f0fcc
title: Joining List Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_join_list_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_join_list_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b72e88bc5ab8db949f94b862f4e564149355dcf579fbef859b553b7711ab86
description: You can use correlation in reports where you need to print additional information in a list, using information from two lists.
products:
  - Consumer Goods
release: "264"
---
# Joining List Objects

You can use correlation in reports where you need to print additional information in a list, using information from two lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The `correlation` element creates the rows for a table based on the iteration over the List Object (LO) that is set in the value attribute. This element matches up the list object used in the <each> node with another LO.

The rows to be inserted are determined by the condition `correlationLI[correlationKey] === eachListLI[key]`.

The supported attributes are:

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Unique name of correlation tag. | String | Yes |
| value | Contains a binding that resolves to an LO. | String | Yes |
| key | Property of the list item in the each tag to compare with. | String | Yes |
| correlationKey | Property of the list item in the correlation to compare with. | String | Yes |

Supports the same child elements as the `each` node.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example When the print engine executes the binding `{{Declarations::order.loSdoConditions}}`, the list items with pkey are compared with the `correlationKey="sdoItemPKey"`. The bindings `{{path=.text1}} {{.conditionValue;numberFormat=8.2}} {{.conditionResult; numberFormat=8.2}}` in the correlation section relates to the LO specified for the correlation node. The extracted additional information about the product is inserted in the rows below the product name. In addition, the resultant list is filtered based on the `cpIsPrintRelevant` property.

```
<!-- left out details for brevity -->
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
<td alignment="center">{{.quantityLogisticUnit; toggleId=DomPrdLogisticUnit;
toggleField=shortText}}</td>
<td alignment="right">{{.quantity}}</td>
<td alignment="right">{{.basePriceReceipt; numberFormat=8.2}}</td>
<td alignment="right">{{.grossValueReceipt; numberFormat=8.2}}</td>
<td alignment="right">{{.valueReceipt; numberFormat=8.2}}</td>
<td alignment="center">{{.taxClassification; toggleId=DomTaxClassification;
toggleField=shortText}}</td>
</tr>
<correlation name="correlation1" value="{{Declarations::order.loSdoConditions}}"
key="pKey" correlationKey="sdoItemPKey">
<filters>
<filter fieldName="sdoItemPKey" value=" " operator="NE" />
<filter fieldName="cpIsPrintRelevant" value="1" operator="EQ" />
</filters>
<tr>
<td />
<td italics="true" colSpan="7">{{path=.text1}} {{.conditionValue;
numberFormat=8.2}} {{.conditionResult; numberFormat=8.2}}</td>
</tr>
</correlation>
</each>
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
</tbody>
```