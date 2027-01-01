---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e235a111540af2a5e0d933fff8a7e6cff4911c9180ab598696fe92e331400c
title: Renew Expired Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renew_expired_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renew_expired_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abcae90d6a7a837a03dca2f739f82732587751eb93ea5ffdd152e188a996e6a1
description: To maintain customer relationships and close deals faster, renew assets and subscriptions after their original end date. Enabling late renewals and trial extensions provides flexibility when customers want to repurchase products.
products:
  - Revenue Cloud
release: "264"
---
# Renew Expired Assets

To maintain customer relationships and close deals faster, renew assets and subscriptions after their original end date. Enabling late renewals and trial extensions provides flexibility when customers want to repurchase products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37479e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37479e71 ">To renew expired assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37479e71 ">
              <p>InitiateRenewal API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

You can change the asset start date even if the subscription renewal date occurs after the subscription end date. The renewal term's start date falls on or after the lifecycle end date. If a gap exists between the asset expiration date and the new renewal start date, the system updates the asset with a new asset state period of zero quantity.

![Choose to override the renewal term for an asset subscription with new start and end dates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_set_renewal_term.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Renewal of expired usage-based assets is only available in orgs with Revenue Cloud Advanced license. If you have an org with both Revenue Cloud Advanced and Revenue Cloud Billing licenses, or you add the Revenue Cloud Billing license later, then you can’t renew expired usage-based assets.

1. In the App Launcher, search for and select **Accounts**.
2. From the Assets tab of an account's page, select the asset you want to review.
3. Select **Renew**.
4. To select a new renewal term start date, on the Set Renewal Term prompt, select **Override Renewal Term** and a date.
5. To save your changes, click **Submit**.