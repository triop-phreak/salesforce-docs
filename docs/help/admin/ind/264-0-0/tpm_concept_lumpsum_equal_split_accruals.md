---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 472303578d52caa22d242d4db5397aced906a53ce73deebdb4ab67e9c2d69122
title: Lump Sum Equal Split Accrual Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_lumpsum_equal_split_accruals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_lumpsum_equal_split_accruals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca9946cd815da559291f152ac5e324f41b91efbedd946ab32774edef62e5b03
description: The Lump Sum Equal Split method evenly distributes a total fixed amount over a defined period. This is useful for costs that are incurred over the entire duration of a tactic, such as weekly advertising space.
products:
  - Consumer Goods
release: "264"
---
# Lump Sum Equal Split Accrual Calculation

The Lump Sum Equal Split method evenly distributes a total fixed amount over a defined period. This is useful for costs that are incurred over the entire duration of a tactic, such as weekly advertising space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## Business Scenario: Weekly Promotion Fee

Calculation: The total amount is divided by the number of days in the period. The calculation includes special rounding with a carry-over to ensure that the total accrued amount exactly matches the lump sum.

For example:, you have a tactic with a lump sum cost of $5,000 for account X and product Y, which runs for 7 days (June 17 to June 23, 2025). You want to split this cost evenly across each day of the promotion.

- Day 1: $714.29
- Day 2: $714.28
- Day 3: $714.29
- ...and so on, until the total reaches $5,000.

Rule Definition: Create a `LumpSum_Equal` rule. The system automatically calculates the daily split based on the Date From, Date Thru, and Value fields.

 
| Rule Attribute | Value |
| --- | --- |
| Rule Type | LumpSum\_Equal |
| Product | Y |
| Account | X |
| Date From | June 17, 2025 |
| Date Thru | June 23, 2025 |
| Value | 5000 |