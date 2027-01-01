---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b919016682064d72697224e314ade359b9922d6d31f67cc32a835f70d398e20b
title: Copying Items in Salesforce Spiff Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_designer_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_designer_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1148235f62844f436d3c98db739b6878a4dbac4095b0a3cb3b15360d65a98697
description: In Salesforce Spiff Designer, easily create elements from existing items by copying plans, payout rules, calculations, and filters.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Copying Items in Salesforce Spiff Designer

In Salesforce Spiff Designer, easily create elements from existing items by copying plans, payout rules, calculations, and filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Copying a Plan

To copy a plan, in the Plans tab, hover over the plan’s name, click the three dots, and select **Copy Plan**. When you copy a plan, any rules associated with that plan are also copied.

The duplicated plan appears in the left panel. The original name is retained with Copy appended at the end. ‌To rename the plan, click the three dots and select **Rename Plan**.

The assigned reps aren’t duplicated. ‌Assign reps to the newly copied plan.

When you copy an entire plan, the rules are duplicated from the original plan. The calculations and logic remain identical to those of the original rules. ‌Consequently, modifying the logic of the duplicated rule also impacts the logic of the original rule. Folders or elements nested under the copied plan aren’t replicated. ‌The copying process pertains ‌to the plan itself, not its nested elements.

## Sharing a Payout Rule

In Spiff Designer, there isn’t a direct option to copy a payout rule from one plan to another. However, you can share payout rules across plans. ‌Go to the plan where you want to include the existing payout rule. ‌Click **New Payout Rule** and enter the original name of the payout rule you want to share from another plan.

These considerations apply when you share a payout rule.

- When sharing payout rules, the payout amount is automatically applied.
- When deleting a shared payout rule, you can delete it permanently or remove it from the plan. If you delete permanently, the rule is removed from all plans where it’s used. ‌To remove a rule from the plan, right-click the number next to the payout rule and select **Remove From Plan**.

## Copying a Datasheet Calculation

To copy a datasheet calculation, click the dropdown arrow on the calculation name bar and select **Copy Field**.

The duplicated datasheet calculation is visible on the datasheet with an identical name and calculation, but with Copy appended at the end.

To incorporate this calculation into any datasheet, go to the datasheet, click the **+** button, and enter the name of the recently duplicated calculation.

You can also find your copied datasheet calculation in the Data tab under Fields on the appropriate object.

## Copying a Worksheet Calculation

To copy a worksheet calculation, right-click the calculation in the worksheet and select **Copy**.

## Copying a Filter

To copy a data filter, go to Filters in the Data tab and locate the filter in the left panel. ‌Click the three dots next to the filter and select **Copy Filter**.

The copied filter is visible in the left panel. The original name is retained with Copy appended at the end.