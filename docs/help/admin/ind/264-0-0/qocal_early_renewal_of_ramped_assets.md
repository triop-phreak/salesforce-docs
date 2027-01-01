---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c5fbe3966d54e194e5e0d088cc416ecf928fd39ad102d1d1ef86646802f70d
title: Early Renewal of Ramped Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_early_renewal_of_ramped_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_early_renewal_of_ramped_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc69ae8dbf5fa468ddf6165e5fdb89d62bac981bcb4243eb4c725855c1e3b51
description: You can renew one or more ramped assets before their scheduled end date to lock in pricing, consolidate contracts, or restructure a large upsell. Early renewal generates cancellation credits for the uncharged portion of the terminated segments and produces a new system-generated ramp structure on the renewal quote.
products:
  - Revenue Cloud
release: "264"
---
# Early Renewal of Ramped Assets

You can renew one or more ramped assets before their scheduled end date to lock in pricing, consolidate contracts, or restructure a large upsell. Early renewal generates cancellation credits for the uncharged portion of the terminated segments and produces a new system-generated ramp structure on the renewal quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d188558e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188558e77 ">To renew group ramp assets early:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188558e77 ">
              <p>InitiateRenewal API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

You can only early renew term-defined products or term-defined bundles in which all child products are also term-defined. You can renew usage-based ramped assets early with the Revenue Cloud Advanced license. If usage-based ramp segments have expired, you can renew them as non-ramp segments but not as continuous ramp segments. To renew nonramped usage-based products, see [Renew Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_assets.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Early renewal for usage-based ramped assets isn’t supported for orgs with the Revenue Cloud Billing license.

## Before You Begin

1. In Setup, find and select **Revenue Settings**.
2. Turn on Ramp Deals for Groups in Quotes and Orders.
    
    The auto-generated ramp schedule structure on the quote depends on the Multiple Ramp Schedules Per Transaction setting. Turn on the setting to create a two-level nested structure. When it's turned off, the process creates a single-level list of segments.
3. To set up ramp deals, add the **Managed Asset Viewer** component to your preferred page layouts, such as the Account page layout.
4. Add the **Assets** related list to the Account page for the Managed Assets list to appear.

To perform early renewal of ramped assets:

- You can select a mix of ramped and non-ramped assets, and at least one term-defined asset. For usage-based assets, only term-defined assets are supported.
- Select term-defined products or term-defined bundles with all term-defined child products.
- If an asset is part of a ramped bundle, the bundle can't contain one-time or evergreen child assets.
- Assets selected can't be expired—they have end dates on or after today's date.

## Early Renew

1. In the Managed Assets viewer, select the assets for early renewal.
2. Click **Renew**.
3. In the Set Renewal Term window, select **Override Renewal Term**, then select **Create a ramp schedule**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If a selected asset is ramped, this option isn't available.
4. Enter a renewal start date on or before the end date of every selected asset.
    
    You receive a warning if the start date falls within a segment that isn't the final segment. All current and future ramp segments from the start date onward are canceled, and new segments are created.
5. Select a segment type and specify the duration:
    
    - **Annual**: Creates 12-month segments. If the total duration isn't a multiple of 12, the last segment covers the remaining months.
    - **Custom**: Specify the number of segments. The total duration is divided equally across segments.
    
    With either segment type, if the duration divided by the number of months has a remainder, that segment is listed first as a prorated segment.
6. Review the cancellation and confirm to generate the renewal quote.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Your customer has a 3-year ramped subscription (Product A) starting January 1, 2026, with segments at quantities of 100, 150, and 200. They also have a non-ramped asset (Product B) ending November 30, 2028.

On March 1, 2027, the sales rep initiates an early renewal for both assets with a start date of June 1, 2027, a 24-month duration, and yearly segment type. Two new 12-month segments are created: June 1, 2027–May 31, 2028 and June 1, 2028–May 31, 2029.

The renewal quote inherits quantity 150 from the active segment and generates cancellation credits for uncharged remainders.

After the renewal quote is generated, you can modify quantities and attribute values and add products to segments. You can't change dates on auto-generated ramp schedule lines, delete auto-generated ramped lines, or remove child products from a ramped bundle. To make those changes and complete the renewal, create a separate amendment.