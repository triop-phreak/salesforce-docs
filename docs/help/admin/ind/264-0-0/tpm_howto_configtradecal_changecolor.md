---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e894bb8d9df1654baee4bbf743a01c7e7d63093a79443f105bdcba123ea0b6e
title: Change Color Using Promotion Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_changecolor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_changecolor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad2ffc967e6540ea817b79aaa53605fbf50c8d4bbe1c99e513eb295b87f80ba8
description: To change the color of the Gantt bars of Trade Calendar when the Promotion Type filter is selected, change the color defined in the related promotion template.
products:
  - Consumer Goods
release: "264"
---
# Change Color Using Promotion Templates

To change the color of the Gantt bars of Trade Calendar when the Promotion Type filter is selected, change the color defined in the related promotion template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77200e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">To edit the promotion template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">Business Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">To update promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">System Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">To open and view Trade Calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77200e60 ">Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **Promotion Templates**, and then click a record.
2. In the Trade Calendar Color field, select a color.
3. Save your changes.

Now, update existing promotions by opening the promotions in Trade Calendar or by running the promotion calculation batch process.