---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bacee02343be963cf18ae5b917e367076e56f399a3bc51306d15ebab72cf8dc6
title: Renew Usage-Based Assets Early
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renew_usage_based_assets_early.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renew_usage_based_assets_early.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7875cdaaceda6777f1b3100f562b1c5c1a709b3fe40478ee2015ae784baef708
description: Change pricing on an active usage-based asset before the asset's end date by setting a new renewal term and negotiating rates and grants.
products:
  - Revenue Cloud
release: "264"
---
# Renew Usage-Based Assets Early

Change pricing on an active usage-based asset before the asset's end date by setting a new renewal term and negotiating rates and grants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d157750e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157750e77 ">For early renewal of usage-based assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157750e77 ">InitiateRenewal API permission set AND Sales Rep persona permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Early renewal of usage-based assets is only available in orgs with the Revenue Cloud Advanced license. If an org has the Revenue Cloud Advanced and Revenue Cloud Billing licenses, or if the Revenue Cloud Billing license is added later, you can't renew usage-based assets early.

Confirm that the asset is active and uses a term-defined product selling model. Early renewal is available for supported Anchor, Pack, Commitment, and ramp usage products. Early renewal isn't available for assets that use a one-time or evergreen product selling model.

Early renewal replaces an active asset's current term with a new term instead of creating a new asset. The renewal start date must be in the future and on or before the asset's end date. Early renewal ends the current term on the day before the renewal start date and begins the renewed term on the renewal start date.

You can renew a single asset from the account's Assets tab or renew multiple assets from the Managed Asset Viewer. To renew assets through the Managed Asset Viewer, see [Renew Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_assets.htm&language=en_US).

1. From the App Launcher, find and select **Accounts**.
2. Select the customer's account, and then select the **Assets** tab.
3. Select the active usage-based asset that you want to renew.
4. Select **Renew**.
5. On the Set Renewal Term prompt, select **Override Renewal Term**, and then enter a Renewal Term Start Date and a Renewal Term End Date.
    
    Set a start date in the future, on or before the asset's end date. Set an end date on or after the renewal term start date. Selecting a renewal term start date overrides the existing subscription renewal term.
6. To save your changes, click **Submit**.
    
    The renewal quote opens for the asset.
7. Review the rates and grants for the new term, adjust them as needed, and then finalize the quote. If the asset's Pricing Source is Last Transaction, the quote starts with the negotiated rates and original sold grant quantities that are effective on the renewal date. Otherwise, the quote starts with active catalog values.
8. Activate the renewal order to create the renewed asset.

The current term ends and the renewed term begins on the renewal start date. The asset's usage entitlements and rate cards are updated for the new term.

For a supported ramp product, each renewal segment uses the asset rates and grants that are effective for the segment's dates. A segment that extends beyond the asset's final segment uses the last active rates and grants.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A customer's usage-based subscription runs from January 1, 2026, through December 31, 2026. On April 1, 2026, you renew the asset early to apply new rates. You select the active asset, select Renew, select Override Renewal Term, and then set the renewal start date to April 1, 2026. The current term ends on March 31, 2026, and the renewed term runs from April 1, 2026, through March 31, 2027.

For rate and grant negotiation on usage-based products, see [Usage-Based Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_amending_rates_and_grants_on_usage_based_products.htm&language=en_US).

To renew a usage-based asset after its term ends, see [Renew Expired Usage-Based Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_expired_usage_based_assets.htm&language=en_US).