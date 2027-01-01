---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c38d37050470d36285a0b46f86cb9c8456667e9efdf21f5040d1a7ac78b63fe
title: Visibility Settings of Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_manage_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_manage_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d61ede0e251f28d68370f8786d6586e69f5bbfbe7fc4c76fd0257745d1264b9b
description: Create a group of elements to show or hide those elements based on visibility conditions and bindings.
products:
  - Consumer Goods
release: "264"
---
# Visibility Settings of Elements

Create a group of elements to show or hide those elements based on visibility conditions and bindings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The supported child elements are:

- visibility: Groups elements and hides them based on visibility conditions and binding. Uses string type of data. This is a required element. The supported child elements are:
    - visibilityBinding: Evaluates visibility based on a given binding
    - visibilityCondition: Evaluates visibility based on the number of filtered list items of an each element.
- table
- img
- p
- h1, h2

The child elements of `visibilityBinding` are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e94">Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e97">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e100">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e103">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e94 ">binding</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e97 ">Points to an object’s field in the Declarations section.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e100 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e103 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e94 ">operator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e97 ">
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

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e100 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e103 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e94 ">value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e97 ">Literal value to filter.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e100 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e103 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e94 ">compareMode</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e97 ">
            <p>Converts LI field values and literal value to string or number for filtering.
              Default is STRING. Supported values are:</p>
            <ul>
              <li>STRING</li>
              <li>NUMBER</li>
            </ul>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e100 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e103 ">No</td>

        </tr>
      </tbody>
    </table>

The child elements of `visibilityCondition` are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e215">Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e218">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e221">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48721e224">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e215 ">eachName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e218 ">Points to a specific each element and its list object and items.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e221 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e224 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e215 ">operator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e218 ">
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

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e221 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e224 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e215 ">value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e218 ">Literal value to filter.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e221 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d48721e224 ">Yes</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Here’s an example where a paragraph is printed only if the sales org value is '0001'.

```
<div>
<visibility>
<visibilityBinding binding="{{Declarations::salesOrg.text}}" value="0001" operator="EQ" />
</visibility>
<p bold="true">{{Labels::SalesOrg01Id; defaultLabel=0001}}</p>
</div>
```