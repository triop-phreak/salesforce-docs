---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90724fd646f88db4ba4a53102735442fb6e49c584cc4949fc7bdfdec8610ab13
title: Add Promotion Color Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_extendpromocolors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_extendpromocolors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37412d8a1f71b3ae2cb5864e52bd4dad67c950fd6c16511ead8ecdbe38838ba6
description: Add the new promotion field as a Promotion Color filter in Trade Calendar. You can add a filter for every sales org.
products:
  - Consumer Goods
release: "264"
---
# Add Promotion Color Filters

Add the new promotion field as a Promotion Color filter in Trade Calendar. You can add a filter for every sales org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117456e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">To add values to the Phase picklist of promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">To add colors to the Color Codes Set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">To assign colors to the new phases or edit the colors for existing phases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">To update promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">To open and view Trade Calendar</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117456e60 ">Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **Sales Organization**, and then select a sales org.
2. To add a custom filter, edit the Available Trade Calendar Color Schemas setting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note To ensure that the field for filtering promotions by colors appears on the Trade Calendar, add at least two options.
3. To enter a name for the custom filter that you added, from Setup, find and select **User Interface** | **Custom Labels**.
4. Search for and select the label, and then add an override value.
5. Save your work.