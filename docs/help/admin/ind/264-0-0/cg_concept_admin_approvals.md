---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c673de92e678b6720af0f0f2f0ea9524521fe40203453bcb8a909e68a2a17f
title: Approvals in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed92e9c8d8c2ffb4a6aa4123da86649e50141543505f610da479c3ae49a677af
description: You can use approvals to control your business processes. Approvals allow a supervisor to approve, reject, or reassign business transactions. You can also set up approvals for specific order types. For example, return orders can be honored only if they are approved by a supervisor.
products:
  - Consumer Goods
release: "264"
---
# Approvals in Retail Execution (Enhanced Model)

You can use approvals to control your business processes. Approvals allow a supervisor to approve, reject, or reassign business transactions. You can also set up approvals for specific order types. For example, return orders can be honored only if they are approved by a supervisor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Set up workflow driven approvals for business processes such as:

- Customer tasks management
- Time reporting
- Order taking: Approvals for advanced orders are shown on the desktop app only when Consider Selectable Promotion isn’t checked and Compute Price isn’t Offline (Button) or Offline (Edit Mode) in the order template.

Use Flows to set up workflow-driven approvals. See [Consumer Goods Cloud Flows](https://help.salesforce.com/s/articleView?id=ind.cg_reference_cg_flows.htm&release=264.0.0&type=5 "Automate some of your repetitive business tasks by using Flows. Consumer Goods Clouds out-of-the-box provides Overridable Flows to automate some of the key business workflows that run behind the scenes for ‌uninterrupted Retail Execution. You can use them as-is or create customizations. These Flows are part of the managed package and are initially in an Inactive status. They can be activated according to your requirements. A comprehensive list of Overridable Flows can be found here.").