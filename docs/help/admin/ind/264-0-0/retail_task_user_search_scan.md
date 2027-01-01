---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3340fe879339fd992dfb68264e1dbc380cca8a218a00ad77ffb554a67751f4ad
title: Add Scan and Search to the Assessment Task Page in Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_user_search_scan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_user_search_scan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5ea31b77bc576a2467c9943b568082a9337fd39d4601dfc9f77df01efeb693e
description: Add the search and scan options to the assessment task page to enable field reps to use the search bar or barcodes to search for a product on their mobile device.
products:
  - Consumer Goods
release: "264"
---
# Add Scan and Search to the Assessment Task Page in Consumer Goods Cloud

Add the search and scan options to the assessment task page to enable field reps to use the search bar or barcodes to search for a product on their mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions with the Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67204e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67204e64 ">To customize assessment task page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67204e64 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The search and scan options are visible only for the inventory and order assessment types.

1. From Setup, select **Object Manager**.
2. In the Quick Find box, enter Assessment Task, and then select **Assessment Task**.
3. Click **Page Layouts**, and then select **Assessment Task Layout**.
4. Click **Mobile and Lightning Actions**.
5. Drag **Search** and **Scan** from the panel onto the Salesforce Mobile and Lightning Experience Actions section.
6. Save your changes.