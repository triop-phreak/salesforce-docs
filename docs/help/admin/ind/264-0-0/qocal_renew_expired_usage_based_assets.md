---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6175f78c7321dff97d377fd2d7b6190bc669dc35f35d98d34fdb90207cfea10
title: Renew Expired Usage-Based Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renew_expired_usage_based_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renew_expired_usage_based_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e327a7657f40fd020a0e6623693b1856c1b6e73de649325e732239c546bdc89e
description: Continue a customer's subscription after a usage-based asset expires by setting a new renewal term and negotiating rates and grants.
products:
  - Revenue Cloud
release: "264"
---
# Renew Expired Usage-Based Assets

Continue a customer's subscription after a usage-based asset expires by setting a new renewal term and negotiating rates and grants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d222479e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222479e79 ">To renew expired usage-based assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222479e79 ">InitiateRenewal API permission set AND Sales Rep persona permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Renewal of expired usage-based assets is available in orgs with the Revenue Cloud Advanced license. If an org has the Revenue Cloud Advanced and Revenue Cloud Billing licenses, or if the Revenue Cloud Billing license is added later, you can't renew expired usage-based assets.

Confirm that the asset expired at the end of its term. A canceled asset isn't eligible for renewal.

When a customer wants to continue a usage-based product after its subscription ends, renew the expired asset instead of creating a new one. The renewal start date must be on or after the asset's lifecycle end date. It can be in the past, today, or in the future. No grace period applies when renewing an expired usage-based asset.

If a gap exists between the asset's lifecycle end date and the renewal start date, a zero-quantity Asset State Period is added for the gap.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you renew an expired ramp usage-based asset, the renewed asset is non-ramped. Creating new ramp segments during late renewal isn't supported. If Pricing Source is **Last Transaction**, the renewal quote uses the rates and grants from the asset's last active ramp segment.

To renew assets through the Managed Asset Viewer, see [Renew Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_assets.htm&language=en_US).

1. From the App Launcher, find and select **Accounts**.
2. Select the customer's account, and then select the **Assets** tab.
3. Select the expired usage-based asset that you want to renew.
4. Select **Renew**.
5. On the Set Renewal Term prompt, select **Override Renewal Term**, and then enter a Renewal Term Start Date.
    
    Set a date on or after the asset's lifecycle end date. Selecting a renewal start date overrides the existing subscription renewal term.
6. To save your changes, click **Submit**.
    
    The renewal quote opens for the asset.
7. Review the rates and grants for the new term, adjust them as needed, and then finalize the quote. If the asset's Pricing Source is **Last Transaction**, the quote starts with the negotiated rates and original sold grant quantities from the asset's last active term. Otherwise, the quote starts with active catalog values.

The renewed term begins on the renewal start date. The asset's usage entitlements and rate cards are updated for the new term.

No usage records are associated with zero-quantity Asset State Periods during gap periods. Consumption or rating of usage during a gap period isn't supported.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A customer's usage-based subscription ended on March 31, and the customer signs a new deal on May 15. You select the expired asset, click Renew, click Override Renewal Term, and then set the renewal start date to May 15. Because the renewal starts after the asset's lifecycle end date, a zero-quantity Asset State Period is added for the gap between the lifecycle end date and the renewal start date. The renewed term begins on May 15.

For rate and grant negotiation on usage-based products, see [Usage-Based Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_amending_rates_and_grants_on_usage_based_products.htm&language=en_US).