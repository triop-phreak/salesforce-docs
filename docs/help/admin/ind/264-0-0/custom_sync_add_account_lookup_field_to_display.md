---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205cf23f342cfe3413eab1dcb39ca5342c250d9cb7e1723e1d944f8aea8a51fd
title: Distribute Display Records Based on Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/custom_sync_add_account_lookup_field_to_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.custom_sync_add_account_lookup_field_to_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f0699601faa2a0f9cec278e244740c05a29085efee4faadd2a419f806825074
description: To sync display data by using named queries, add an account lookup field to the Display object in Consumer Goods Cloud. Then, to sync the Display account data to the offline mobile app, add the account field to the mobility relevant field sets.
products:
  - Consumer Goods
release: "264"
---
# Distribute Display Records Based on Account

To sync display data by using named queries, add an account lookup field to the Display object in Consumer Goods Cloud. Then, to sync the Display account data to the offline mobile app, add the account field to the mobility relevant field sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72980e62">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72980e62 ">To add account lookup field</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72980e62 ">
              <p style="margin-bottom:0;">CGCloud Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Display, go to **Fields & Relationships** and then click **New**.
2. Select **Lookup Relationship** and then click **New**.
3. In Related To, select **Account** and click **Next**.
4. In Field Label and Field Name, enter Account.
5. Save your changes.
6. To add the lookup field to the mobility relevant field set, open the Mobility Relevant field set of the Display object.
    
    To define fields for the mobile app, see [Mobile relevant field set](https://help.salesforce.com/s/articleView?id=ind.cg_admin_define_mobile_relevant_fields.htm&language=en_US).
7. Drag and drop the **Account** field to the In the Field Set box.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

To add an account to the display records, from the App Launcher, find and select **Displays**. In the Accounts tab, click **New** and complete the workflow to add the desired account.

![The details page of the Super Bowl Snacks display record and its account information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_sync_add_customer_lookup_cgcloud.png)