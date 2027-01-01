---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dede5c3102cfce2c3e916b26a073b482cff18a1fdba9861cecc694131f51a817
title: Create an Assortment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_create_an_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_create_an_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98033d1d6f53025faf00791e34f3d9ed64526082f57ca060ea2b5124dc44460e
description: An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers. The assortments you create on the desktop can be used in the mobile app as well.
products:
  - Consumer Goods
release: "264"
---
# Create an Assortment

An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers. The assortments you create on the desktop can be used in the mobile app as well.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11379e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e49 ">To create an assortment:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11379e49 ">Retail Execution Foundation</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select Assortments, and then click New.
    
    Provide these details:
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the product assortment. |
    | Closed Assortment | Indicates if the assortment is closed, meaning only products within this list are typically allowed in an order. |
    | Assortment Specification | Assortment specification used for creating the product assortment. |
    | Start Date | Start date of the validity period of an Assortment. |
    | End Date | End date of the validity period of an Assortment. |
    | Description | The description of the assortment. |
    
    When operating with high volumes of data, use Data Loader to quickly import the list of stores and products and associate them to assortments.
2. Save your changes.