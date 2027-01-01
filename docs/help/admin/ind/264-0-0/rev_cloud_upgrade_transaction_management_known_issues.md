---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cac6cdccf7245bbc295aff51ebfa582f563f0d9ef86ff2360ed7445d8b2beee7
title: Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_transaction_management_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_transaction_management_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 079766789266ac1d608794b68f74bb3536bf9966441b8caf98ec85ba6bc0c095
description: If you set up Transaction Management in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Management

If you set up Transaction Management in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Ramp Uplift Type, Repricing, and Ramp Schedule Editing Issues

After your Salesforce org upgrades to Winter '27, sales reps editing ramp deals that use compound uplift are experiencing incorrect prices. When sales reps reprice products or add uplift percentages in the Sales Transaction Line Editor, the compound uplift isn’t getting calculated as expected.

Also, when sales reps edit a ramp deal schedule, the added segments don’t show in the Edit Ramp page because the user doesn’t have the Field permissions listed in the workaround.

Cloned amendment or renewal quote or order segments don’t retain the selected Ramp Uplift Type and the type can’t be updated manually.

If you’re using a standard permission set license (PSL) or a custom PSL, you encounter these issues.

As a workaround, have your Salesforce admin manually update the Price and Tax Calculation for Quoting and Create Orders from Quotes permission sets. Assign Read and Write permission to these object fields.

Quote Line Item and Order Product:

- Ramp Uplift Type
- Applied Unit Price Uplift Percent
- Unit Price Uplift

Quote Line Group and Order Product Group:

- Ramp Uplift Type
- Unit Price Uplift

We're working on a fix to resolve this issue as soon as possible.