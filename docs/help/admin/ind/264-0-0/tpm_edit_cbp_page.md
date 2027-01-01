---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d76c214bf0c61d50a685fd17a68cd8956920fc3c44f5ab03ae5d7ef088f9b3
title: Edit Customer Business Plan Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_edit_cbp_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_edit_cbp_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4527c95c8280cf29f7c6cd968c18521ddc7674f937d837b7f910b35e1b05e246
description: Show only the fields that key account managers (KAMs) want to see in the Promotions tab. If KAMs aren't using scenario planning, hide the Promotions tab from the Customer Business Plan page.
products:
  - Consumer Goods
release: "264"
---
# Edit Customer Business Plan Page

Show only the fields that key account managers (KAMs) want to see in the Promotions tab. If KAMs aren't using scenario planning, hide the Promotions tab from the Customer Business Plan page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46543e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46543e66 ">To edit the customer business plan page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46543e66 ">CGCloud Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note By default, the Promotions tab is visible.

1. To select the field shown in the Promotions tab, perform these steps:
    
    1. From the object management settings for Advanced Promotions, go to **Field Sets**.
    2. Click **Customer Business Plan Promotions**.
        
        If you're working on multiple sales org, create a fieldset for each of the sales orgs with the format CBP\_Tab\_<sales org name>, and use the sales org-related fieldset to customize the Promotions tab.
    3. Select the fields to be shown in the Promotions tab.
    
    Only the first 15 fields from the list are shown in the Promotions tab. Out of these 15 fields, a KAM can see only the fields for which they at least have read access.
2. To hide the Promotions tab, perform these steps:
    1. From the App Launcher, find and select **Customer Template**.
    2. From **Show Promotions in Business Plan**, select **Disabled**.