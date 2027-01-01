---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c33c53f86c7d8b66a977ec4bda18cc998b5e96f9b72ad4cece0d16cf1c6f057
title: Create Ramp Deals with Standard or Compound Price Uplifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deal_compound_uplift_sales_reps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_compound_uplift_sales_reps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ad49f3046fbe2e6b07a145d6c05240b03ed821bf1f14bbee39a874eac110286
description: Ramp deals break a multi-year contract into segments so that price, quantity, and terms can change over the life of the deal. Standard uplifts apply to the original list price, which works well for predictable contracts. However, many enterprise customers negotiate agreements where the annual increase applies to the prior year's net price rather than the list price. Compound uplifts reflect the growing value of a subscription over time and are common in multi-year contracts.
products:
  - Revenue Cloud
release: "264"
---
# Create Ramp Deals with Standard or Compound Price Uplifts

Ramp deals break a multi-year contract into segments so that price, quantity, and terms can change over the life of the deal. Standard uplifts apply to the original list price, which works well for predictable contracts. However, many enterprise customers negotiate agreements where the annual increase applies to the prior year's net price rather than the list price. Compound uplifts reflect the growing value of a subscription over time and are common in multi-year contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174415e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e81 ">For sales reps to use Ramp Uplift Type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e81 ">
              <p>Price and Tax Calculation for Quoting and Manage Revenue Lifecycle Management
                permissions</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Create Orders from Quotes permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Without compound uplift, sales reps calculate compounded prices in spreadsheets. Deal desk analysts can't easily audit the math, and a risk for finance teams is that they forecast the deal at the wrong contract value. With compound uplift, Salesforce automates the calculation, sets the applied unit price uplift for each segment, and preserves the uplift type in amendments and renewals. As a result, Sales reps present what they conclude is a fair, predictable price to the customer. Deal desk analysts can approve deals faster because the price waterfall shows exactly how the compounded price calculates. Sales operations managers can forecast revenue with confidence.

The ramp uplift type is set at the ramp schedule group level. When a sales rep changes the type on a ramp schedule group, the new type propagates to every group segment and ramped line item, repricing the transaction.

To select standard or compound uplift for a ramp deal, sales reps complete these steps.

1. Open the quote or order in Sales Transaction Line Editor (STLE).
2. Add a ramp schedule group and its segments, or open an existing ramp schedule group.
    
    The new ramp schedule group inherits the default ramp uplift type from Revenue Settings.
3. Click the ramp schedule group name to open the side panel.
4. Set Ramp Uplift Type to Standard or Compound.
    
    Set this value on the parent ramp schedule group only. For individual segments and line items, the ramp uplift type is read-only. If Multiple Ramp Schedules Per Transaction is off, set the type on the single ramp schedule segment. In both cases, Transaction Management cascades the change to every ramped line in the schedule.
5. Enter the Unite Price Uplift % for each segment.
    
    The first segment always acts as the baseline. Segments with a zero percent uplift or with no uplift entered react the same way. The prior segment's cumulative multiplier carries over and no new uplift applies.
6. Save your changes.
    
    Transaction Management applies the ramp uplift type on every ramped segment and line item, and Native Global Pricing (NGP) reprices the transaction. For a compound ramp schedule, NGP reprices every line in the group because each segment's price depends on the segment before it. For a standard schedule, only the segments that you change reprice. NGP populates the applied unit price uplift on each line item with the effective percentage used to calculate the net price. Confirm the values in the price waterfall.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

**Compare Standard and Compound Uplifts.**

Consider a 3-year ramp deal with a $50.00 list price and a 10% annual uplift. These tables show how the two modes produce different prices.

Standard Uplift

   
| Segment | List Price | Segment Uplift % | Net Unit Price |
| --- | --- | --- | --- |
| Year 1 | $50.00 | 0% | $50.00 |
| Year 2 | $50.00 | 10% | $55.00 |
| Year 3 | $50.00 | 10% | $55.00 |

Compound Uplift

     
| Segment | List Price | Segment Uplift % | Cumulative Multiplier Calculation | Applied Unit Uplift % | Net Unit Price |
| --- | --- | --- | --- | --- | --- |
| Year 1 | $50.00 | 0% | Baseline (1.0000) | 0% | $50.00 |
| Year 2 | $50.00 | 10% | 1.0000 × 1.10 = 1.1000 | 10% | $55.00 |
| Year 3 | $50.00 | 10% | 1.1000 × 1.10 = 1.2100 | 21% | $60.50 |

In standard mode, Year 3 yields $55.00. In compound mode, Year 3 yields $60.50. The 21% applied unit price uplift in Year 3 reflects the geometric effect of two compounded 10% uplifts: (1.10 × 1.10) − 1 = 21%.

A segment with a zero percent compound uplift is a carryover. The prior cumulative multiplier remains rather than resetting, so the segment maintains the compounded gain from earlier segments.