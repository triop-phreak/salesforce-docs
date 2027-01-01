---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df9de7f4639e4969fa18938b26cbde7503c7ee29acf2b090ee6fca9c1723f7e
title: Considerations for Ghost Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_rules_ghost.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_rules_ghost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afdc4b3bd1a5e420c4e2972b479959c0637dcd358bdccb2411fa491adfcad867
description: Ghost rules are payout rules where the output doesn’t contribute to a rep's total commission amount for a statement period. Ghost rules are helpful in situations where you want to start building or testing rules for the next quarter or year, or when you want to perform mid-year plan changes.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Ghost Rules

Ghost rules are payout rules where the output doesn’t contribute to a rep's total commission amount for a statement period. Ghost rules are helpful in situations where you want to start building or testing rules for the next quarter or year, or when you want to perform mid-year plan changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

- Ghost rules are visible only to uses with these privileges. An icon appears next to the rule name on a rep’s statement.
    - The default Company Admin role
    - The default Finance role
    - A custom role with the Designer Configuration: Manage permission turned on
- Ghost rules are commonly used in these scenarios.
    - Calculating reporting fields
    - Calculating reporting metrics
    - Updating rules
    - Testing rules
- To make a payout rule a ghost rule, turn it on from the right panel under PAYOUT.
- You can track the ghost rule results against your current commission plan. Ghost rules help you make crucial decisions as you finalize the plans for next year, and you can use the data or analysis and reporting.
- If a ghost rule assigned to a plan has an error, the statement also has an error.