---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ff8fdad994bf093128899c42253788c8a589c56277ee8d6ee6d0acf249696e
title: Rename Standard Objects (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_rename_standard_object_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_rename_standard_object_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6608da2d302836f725b6e5d0249e49b930bdfc847d2eceeaae4ede8a897f1490
description: After the installation of the managed package is completed, you must rename and align some standard object labels with the CGCloud (managed package) labels.
products:
  - Consumer Goods
release: "264"
---
# Rename Standard Objects (Enhanced Model)

After the installation of the managed package is completed, you must rename and align some standard object labels with the CGCloud (managed package) labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14713e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14713e64 ">To rename objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14713e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Rename Tabs and Labels**.
2. Rename these standard objects with the singular and plural CGCloud labels.
    
      
    | Standard Object Label | CGCloud Object Label (Singular) | CGCloud Object Label (Plural) |
    | --- | --- | --- |
    | Assortment | Product Assortment | Product Assortments |
    | Assortment Product | Product Assortment Product | Product Assortment Products |
    | Store Assortment | Product Assortment Customer | Product Assortment Customers |
3. Deselect Starts with vowel sound.
4. Save your changes.