---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de881ca06accebcc8ab5d7a3325951abe5d2a8f2d78dda2a6bb3b6010c58cf6c
title: Track Usage Components with Unified Usage Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_track_usage_with_unified_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_track_usage_with_unified_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9057106fbece07fdb3b0b884c370b38aca690ea1b027d5f64055e7419dbda64
description: After an order is activated, assetized, and entitlements are granted, you can use the dashboard to track wallet balances, monitor overages, and verify applicable rates.
products:
  - Revenue Cloud
release: "264"
---
# Track Usage Components with Unified Usage Dashboard

After an order is activated, assetized, and entitlements are granted, you can use the dashboard to track wallet balances, monitor overages, and verify applicable rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26502e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26502e74 ">To access the unified usage dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26502e74 ">Usage Management Run Time User</td>

          </tr>
        </tbody>
      </table>

Before you access the unified dashboard, make sure that you’ve completed these prerequisites.

- [Select the latest Rating Discovery Procedure in Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_rating.htm&type=5&language=en_US).
- [Add Usage Component to the Record Pages](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_asset_record_page_for_usage_selling.htm&type=5&language=en_US).

#### See Also

- [Grant Binding](https://help.salesforce.com/s/articleView?id=ind.qocal_grant_binding.htm&type=5&language=en_US)
- [Anchor Products with Packs](https://help.salesforce.com/s/articleView?id=ind.qocal_understanding_rate_on_packs.htm&type=5&language=en_US)

## Access the Unified Usage Dashboard

Go to the usage dashboard and review the individual tabs for usage details, grants, and policies.

1. From the App Launcher, find and select the **Usage Management App**.
2. To view the dashboard, go to the relevant account page for pooled resources, or an asset page for independent resources.
3. Click **Usage Details**.
    
    The Usage Details tab lists all assets that are bound to the account, such as assets, contracts, or any custom object.
4. To view the grants available for each resource, click **Grants**.
    
    The Grants tab lists all associated grants with details, such as the associated product and the rollover and refresh policies, with the effective period dates.
5. To view the policies that govern the usage resources, click **Policies**.
    
    The Policies tab shows a centralized list of the governing policies created for the target, such as aggregation policies, rating frequency policies, and overage policies.

## View Applicable Rates

When a customer has multiple assets bound to the same account, such as a standard anchor product and an add-on pack with different rates and validity periods, Consumption Management automatically identifies and shows the winning rate. The proration engine evaluates these varying validity periods and shows you the currently applicable net unit rate.

1. On the Account page, click **Rates**.
    
    The Rates section shows the finalized, winning rates for any consumption on the account or asset. This tab ensures that you’re viewing the net rate the rating engine uses for rate calculations. For example, a newer add-on pack rate takes precedence over an older anchor rate until the pack expires.
2. To view the specific negotiated rate for an individual asset, go to that asset record page, and then click **Rates**.

## Monitor Wallet Balances

Track how many grants have the customer consumed and what remains available.

1. On the Account page, click **Wallets**.
    
    The Wallet tab shows digital wallets that represent parent buckets created for the resources, such as data, calls, and compute time. The visual indicators show the percentage of resources consumed.
2. To open the parent Usage Entitlement Bucket record associated with the wallet, click **View Details**.
    
    The record shows the aggregated balance of all associated grants in the Total Age of Balance field.
3. To view child buckets associated with the parent bucket, click **Related** in the Usage Entitlement Bucket record.
    
    The Related tab shows child buckets under the Usage Entitlement Bucket section with the balances for individual purchases or add-on packs.
4. To review the detailed audit trail for either a parent or child bucket, click **Wallet Statement** in the Usage Entitlement Bucket record.
    
    The Wallet Statement tab provides a chronological log of all credit entries and debit entries.