---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3191df1606bcc12da8af9621817c5d11cd2915b63ef2e9f74e19fdfb8dcd130b
title: "Example: Reinstating a Policy After Cancellation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_example_reinstating_policy_after_cancellation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_example_reinstating_policy_after_cancellation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e519208c811ca4d5642a17decc214ba6c023415c09fba5ac25f90fd65ed33298
description: A policy is issued from 1 Jan 2026 to 31 Dec 2026 and canceled effective 1 Sep 2026. The customer requests reinstatement starting 1 Oct 2026.
products:
  - Insurance
release: "264"
---
# Example: Reinstating a Policy After Cancellation

A policy is issued from 1 Jan 2026 to 31 Dec 2026 and canceled effective 1 Sep 2026. The customer requests reinstatement starting 1 Oct 2026.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

## Resulting Policy Versions

- Original issued version: 1 Jan 2026 to 31 Dec 2026
- Canceled version: 1 Jan 2026 to 31 Aug 2026 (policy canceled effective 1 Sep 2026)
- Reinstated version: 1 Oct 2026 to 31 Dec 2026 (gap from 1 Sep to 30 Sep)

## System Behavior

The system:

- Creates a new policy version starting 1 Oct 2026
- Prorates amounts for the remaining term
- Generates reinstatement transactions
- Enables billing for the reinstated period