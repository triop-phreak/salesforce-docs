---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f149e78c81bda4dfddfd483997a4199f6a89f596168f36eb5860835d9c5b8cd
title: Set Up Ramp Deals with Standard or Compound Price Uplifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deal_compound_uplift.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_compound_uplift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19e51e125c3b28d726b1b1b37142f0c7ad07fc6b251ee708a639a0c3b46514e6
description: Salesforce admins configure either standard or compound price uplifts for ramp schedule groups so sales reps can quote multi-year deals. The uplift type selection determines a flat annual increase or an increase that builds on the prior segment's net price. Compound uplifts match how many enterprise customers negotiate multi-year contracts. They keep pricing transparent for approvers and remove the manual steps that lead to quoting errors and forecast drift.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Ramp Deals with Standard or Compound Price Uplifts

Salesforce admins configure either standard or compound price uplifts for ramp schedule groups so sales reps can quote multi-year deals. The uplift type selection determines a flat annual increase or an increase that builds on the prior segment's net price. Compound uplifts match how many enterprise customers negotiate multi-year contracts. They keep pricing transparent for approvers and remove the manual steps that lead to quoting errors and forecast drift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124408e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">To configure the default Ramp Uplift Type in Revenue Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">To set the Ramp Uplift Type on quote line groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">Create on Quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">To set the Ramp Uplift Type on order product groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124408e79 ">Create on Orders</td>

          </tr>
        </tbody>
      </table>

From Setup, in the Quick Find box, enter Revenue Settings, and select **Revenue Settings**. Then, turn on Advanced Detail Line Pricing. Set the default Ramp Uplift Type to standard or compound uplift.

Compound uplift calculations require this preference. If Advanced Detail Line Pricing is off, Salesforce doesn't show the compound option in the Ramp Uplift Type picklist or in the Default Ramp Uplift Type setting.

While in Revenue Settings, also turn on Ramp Deals for Groups in Quotes and Orders. The Ramp Uplift Type applies to group-based ramp deals. Set the Default Ramp Uplift Type to standard or compound. New ramp schedules inherit this default, but sales reps can override it at the ramp schedule group level.

- Standard: Each segment's uplift applies to the original list price.
- Compound: Each segment's uplift builds on the net price of the prior segment.

The prebuilt Revenue Cloud Default Pricing Procedure doesn't update automatically. If you use the prebuilt template, clone the latest template to apply the updates.

Follow [Use Advanced Transaction Detail Line Pricing to Map Custom Fields](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_detail_line_pricing_for_custom_and_derived_products.htm&type=5&language=en_US) and add another map line item mapping ItemApplUnitPriceUpliftPct\_\_std to itemDetailApplUnitPriceUpliftPct\_\_std to the prebuilt template.

From Setup, select **Object Manager**. Search for and select the quote or order object. Click **Lightning Record Pages**, then the quote or order record page. Click **Edit** to open Lightning App Builder. Select the Sales Transaction Line Editor (STLE) component to add the Ramp Uplift Type field to the quote line group and order product group. Add the Applied Unit Price Uplift field to the quote line item and the order product.

Synch the context definition before using compound uplift.