---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d09b65b7b7cabc9349f8129c218d1f9fa1cbea5ca093798fef8132c483adf233
title: Data Sorting in Ascending or Descending Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_sort_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sort_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7090bf58f81a1086b116b7d7b0281aae2727b8f55f02e88b1f93cdbb96932b67
description: The orderCriteria sorts the List Item (LI) of a List Object (LO).
products:
  - Consumer Goods
release: "264"
---
# Data Sorting in Ascending or Descending Order

The orderCriteria sorts the List Item (LI) of a List Object (LO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The child element, `orderCriterion`, sorts the list based on the input values. If more than one element is defined, then the first defined value is sorted and the list is further sorted based on the subsequent defined values.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39966e71">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39966e74">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39966e77">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39966e80">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e71 ">fieldName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e74 ">Contains the name of the LI field of the LO to sort by.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e77 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e80 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e71 ">direction</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e74 ">
            <p>Direction of sorting order. Supported values are:</p>
            <ul>
              <li>ASC: ascending order</li>
              <li>DESC: descending order</li>
            </ul>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e77 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e80 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e71 ">compareMode</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e74 ">
            <p>Converts LI field values and literal value to string or number for filtering.
              Default is STRING. Supported values are:</p>
            <ul>
              <li>STRING</li>
              <li>NUMBER</li>
            </ul>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e77 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d39966e80 ">No</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Here’s an example where the product ID is sorted in descending order:

```
<orderCriteria>
<orderCriterion fieldName="prdId" direction="DESC" compareMode="NUMBER" />
</orderCriteria>
```