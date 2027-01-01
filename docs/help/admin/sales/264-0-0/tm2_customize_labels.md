---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78f6195c274bb96658270ea9af7587f6e3b3b8769a091ad18487f7ae5d43c6d
title: Customize Territory Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_customize_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_customize_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c22c7ba8d553966385c7956a7a03b367e891695c3247c98fe70f086c60560f68
description: Reflect your business practices when you customize Sales Territories labels that appear in Salesforce. For example, change the Territory field on opportunities to District.
products:
  - Sales Cloud
release: "264"
---
# Customize Territory Labels

Reflect your business practices when you customize Sales Territories labels that appear in Salesforce. For example, change the Territory field on opportunities to District.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73464e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73464e72 ">To customize Sales Territories labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73464e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Rename Tabs and Labels in the Quick Find box, and then select **Rename Tabs and Labels**.
2. Click **Edit** next to Territories.
3. In the Singular and Plural fields, enter your custom labels. These labels replace instances of Territory and Territories on end-user pages. For example, the Assigned Territories related list on accounts becomes Assigned Districts.
4. Click **Next**.
5. In the Territory Label fields, enter your custom labels. These labels replace instances of Territory Label in the report builder and output and in the Object Manager field settings for territories. For example, Territory Label becomes District Label.
6. Save your changes.