---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2994019ac4104d64b5c08b3877a9da00583ced9ddfadae434aa53be38bbb602c
title: Configure Milestone Billing for a Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_configure_milestone_billing_for_a_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_configure_milestone_billing_for_a_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea54269903bbb3341504e7e7577eee0bf968e2f64634098125e3cc615a730bf
description: Assign a milestone billing treatment to a policy in the draft state to define how payments are distributed before the policy is finalized and sent for billing.
products:
  - Insurance
release: "264"
---
# Configure Milestone Billing for a Policy

Assign a milestone billing treatment to a policy in the draft state to define how payments are distributed before the policy is finalized and sent for billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Billing and Revenue Cloud Billing add-ons</td></tr></tbody></table>

1. Open the Related tab of the draft policy you want to configure.
2. Locate **Insurance Policy Billing Information** and click **Edit**.
3. In the Billing Treatment field, type and select a [milestone billing treatment](https://help.salesforce.com/s/articleView?id=ind.billing_milestone_plans.htm&type=5&language=en_US).
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note You can change the billing treatment from the original policy, but only to a Milestone or One-Time treatment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Milestone percentage splits and offset dates are defined in the billing treatment.

- **[Example: Configure a 60/30/10 Milestone Split](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_example_configure_a_milestone_split.htm&release=264.0.0&type=5)**  
    To configure a 60/30/10 milestone split, create three Billing Treatment Items, each linked to the same Billing Treatment. Each item represents one milestone and defines both the percentage to bill and when it is due.