---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21599914bf4e8b997eaa02133089f4f2c345cfb17d293d61721ee28f0237fa55
title: Configure Milestone Billing for Policy Endorsements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_configure_milestone_billing_for_policy_endorsements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_configure_milestone_billing_for_policy_endorsements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f50687dce279307f2e390407c26e3b1fc7176896ac6a6e577b79b70cf2437801
description: Enable milestone plans for price amendments to automatically distribute mid-term price changes across defined payment schedules.
products:
  - Insurance
release: "264"
---
# Configure Milestone Billing for Policy Endorsements

Enable milestone plans for price amendments to automatically distribute mid-term price changes across defined payment schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Billing and Revenue Cloud Billing add-ons</td></tr></tbody></table>

Prerequisites:

- Confirm Billing Treatments are configured for milestone-based billing.
- Verify administrative permissions to modify Billing Settings.

1. From the App Launcher, find and select **Billing Settings**.
2. Turn on **Milestone Plans for Amendments**.

After this preference is enabled, the Billing Treatment field becomes available on amendment Billing Schedule records.