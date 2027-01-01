---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6546378b0e6efe92ccb98ef0bbc1e5e66ab54dc180fd0266a7af478f08cae21
title: PivotItems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pivotitems_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pivotitems_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c6ea62f1b5deea738c721c9f452020bfe38ff5e3d9e4db9fff0bb4b9c1ff0ef
description: PivotItems in a datasource contract cover the differences between schemas.
products:
  - Consumer Goods
release: "264"
---
# PivotItems

PivotItems in a datasource contract cover the differences between schemas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

Let’s understand PivotItems with an example. `BpaCustomer` and `BpaAddress` are two separate entities in Consumer Goods Cloud Modeler. `BpaAddress` stores the addresses of a customer as a list object (one address per record). Each `PivotItem` creates one list item in the list object. `PivotItem` defines a mapping between the record columns and the property names of the list item.

![Pivotitems in DataSource Contract](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_pivotitems.png)

Datasource runs a query on the Account entity and selects both addresses, resulting in a single row in the JSON representation. To reuse this result, it’s transformed into two JSON objects to be instantiated as list items of the existing LoBpaAddress (list object in BpaAddress). The transformation occurs at the data access layer of the CG Cloud offline mobile app.

To enable this process, use these functions:

- `Normalize()` - to transform the data from database items to list items.
- `Denormalize()` - to transform list items back to a representation that can be stored in the database.

`PivotItems` must contain at least two PivotItem sub nodes with unique IDs. You can use these properties in `PivotItem`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62508e106">Property</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62508e109">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62508e112">Supported Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e106 ">
            <code>Attribute</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e109 ">Loads data from a Salesforce database table.</td>

          <td data-label="Supported Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e112 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Name
Value
Column
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e106 ">
            <code>PivotConstant</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e109 ">PivotConstant delivers a constant value.</td>

          <td data-label="Supported Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e112 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Name
Value
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e106 ">
            <code>PivotDerivedAttribute</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e109 ">Specifies derived attributes like a composition of string values and table
            content. For example,<code>&lt;PivotDerivedAttribute
                name="address" pivotName="ShippingAddress" value="Account.ShippingStreet || ', ' ||
                Account.ShippingPostalCode " /&gt; </code></td>

          <td data-label="Supported Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e112 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Name
PivotName
Column
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e106 ">
            <code>DateTimeAttribute</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e109 ">Stores date and time-related data. You can use this property multiple times
            identified by <code>Datename</code> and <code>TimeName</code> attributes.</td>

          <td data-label="Supported Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d62508e112 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Column
Datename
Table
TimeName
</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

This source code illustrates a sample `PivotItems` node:

```
<PivotItems>
      <PivotItem id="Delivery">
        <Attribute name="validFrom" table="Product2" column="Delivery_Valid_From__c" />
        <Attribute name="validThru" table="Product2" column="Delivery_Valid_Thru__c" />
        <PivotConstant name="prdStateType" value="DLV" />
        <PivotDerivedAttribute name="state" pivotName="Delivery_State" value="CASE WHEN #compareAsDate('Delivery_Valid_From__c', 'Date', 'le', #TodayAsDate#, 'Date')# AND #compareAsDate('Delivery_Valid_Thru__c', 'Date', 'ge', #TodayAsDate#, 'Date')# THEN 'Available' ELSE 'NotAvailable' END" />
      </PivotItem>
      <PivotItem id="Field">
        <Attribute name="validFrom" table="Product2" column="Field_Valid_From__c" />
        <Attribute name="validThru" table="Product2" column="Field_Valid_Thru__c" />
        <PivotConstant name="prdStateType" value="FLD" />
        <PivotDerivedAttribute name="state" pivotName="Field_State" value="CASE WHEN #compareAsDate('Field_Valid_From__c', 'Date','le', #TodayAsDate#, 'Date')# AND #compareAsDate('Field_Valid_Thru__c', 'Date', 'ge', #TodayAsDate#, 'Date')# THEN 'Available' ELSE 'NotAvailable' END" />
      </PivotItem>
      <PivotItem id="KAM">
        <Attribute name="validFrom" table="Product2" column="KAM_Valid_From__c" />
        <Attribute name="validThru" table="Product2" column="KAM_Valid_Thru__c" />
        <PivotConstant name="prdStateType" value="KAM" />
        <PivotDerivedAttribute name="state" pivotName="KAM_State" value="CASE WHEN #compareAsDate('KAM_Valid_From__c', 'Date', 'le', #TodayAsDate#, 'Date')# AND #compareAsDate('KAM_Valid_Thru__c', 'Date', 'ge', #TodayAsDate#, 'Date')# THEN 'Available' ELSE 'NotAvailable' END" />
      </PivotItem>
      <PivotItem id="NewItem">
        <Attribute name="validFrom" table="Product2" column="New_Item_Valid_From__c" />
        <Attribute name="validThru" table="Product2" column="New_Item_Valid_Thru__c" />
        <PivotConstant name="prdStateType" value="New" />
        <PivotDerivedAttribute name="state" pivotName="New_State" value="CASE WHEN #compareAsDate('New_Item_Valid_From__c', 'Date', 'le', #TodayAsDate#, 'Date')# AND #compareAsDate('New_Item_Valid_Thru__c', 'Date', 'ge', #TodayAsDate#, 'Date')# THEN 'Available' ELSE 'NotAvailable' END" />
      </PivotItem>
    </PivotItems>
```