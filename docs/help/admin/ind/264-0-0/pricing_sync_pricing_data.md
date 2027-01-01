---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b4db1fa5f7b025f85d810a2f21b9ee25bf09ad84fd8f86ea378540d64b450a8
title: Sync Pricing Data in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_sync_pricing_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 826a4b1463ce30b6f27670a852ea92950052543c194dc1d1d33b4ca49c486628
description: Regularly sync your pricing data in Salesforce Revenue Cloud to ensure the latest information is available in decision tables that are mapped to a pricing recipe and have their usage type set to Pricing.
products:
  - Revenue Cloud
release: "264"
---
# Sync Pricing Data in Revenue Cloud

Regularly sync your pricing data in Salesforce Revenue Cloud to ensure the latest information is available in decision tables that are mapped to a pricing recipe and have their usage type set to Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72046e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72046e87 ">To enable data sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72046e87 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72046e87 ">To ensure complete sync of decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72046e87 ">Assetize Order</td>

          </tr>
        </tbody>
      </table>

You should sync pricing data whenever there are updates to your product prices, discounts, or any other pricing-related data that decision tables consume. Syncing pricing data is crucial for accurate pricing calculations. This ensures consistency across your sales processes and supports features like derived pricing. Without it, inconsistencies could impact final net price calculations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important For an accurate sync, set the Usage Type to **Pricing** for any decision table containing source objects. If a complete sync fails, we recommend using the System Admin permission set.

The sync operation is a manual process.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. In the Sync Pricing Data section, click **Sync**.

The sync refreshes all decision tables that are mapped to a pricing recipe and have their usage type set to Pricing.

After refreshing or cloning a sandbox, you must manually re-run Sync Pricing Data and refresh each decision table individually. Pricing data doesn't automatically carry over from the source org.

- **[Automate Pricing Data Sync with a Scheduled Flow](https://help.salesforce.com/s/articleView?id=ind.pricing_automate_pricing_data_sync.htm&release=264.0.0&type=5)**  
    Create a scheduled flow that refreshes your pricing decision tables on a regular cadence so that Revenue Cloud always uses current pricing data without requiring a manual sync.