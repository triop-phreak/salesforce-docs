---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84f3a688c3a68da0a49beb978a272606e15c8ba834cd0b0068e34cde30f1f474
title: Manage Multi-Root Quoting and Policy Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_root_quoting_and_policy_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_quoting_and_policy_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95112cd343decb1742d267cc220e0634cb45f2c14d4fcd69aab18459c95250a
description: Streamline insurance sales by grouping multiple root products such as Auto, Home, and Medical into a single quote and policy structure. Insurance carriers can add multiple root products to a quote and offer them together as a single unit. This topic explains what a multi-root policy is, how it differs from a single-root policy, and the key considerations across quoting and policy lifecycle management.
products:
  - Insurance
release: "264"
---
# Manage Multi-Root Quoting and Policy Lifecycle

Streamline insurance sales by grouping multiple root products such as Auto, Home, and Medical into a single quote and policy structure. Insurance carriers can add multiple root products to a quote and offer them together as a single unit. This topic explains what a multi-root policy is, how it differs from a single-root policy, and the key considerations across quoting and policy lifecycle management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform</td></tr></tbody></table>

This model supports scenarios where carriers sell and service multiple products for the same customer. Managing these products as independent quotes and policies increases complexity across pricing, lifecycle operations, and financial tracking. Multi-root policies reduce this fragmentation by enabling multi-product quoting and centralized lifecycle management while preserving product-level separation.

Let's consider an example. Sara, a captive agent, creates a quote for a customer who requires Auto Gold auto insurance coverage, Dental Gold medical coverage, and Term Life Standard life insurance. She creates a single multi-root quote that includes all three products. When the policyholder accepts the quote, each product is issued as a separate child policy and linked under one parent policy.

Product setup for multi-root policies is identical to single-root policies. You can add single-root bundles to a quote, and you can add the same bundle multiple times if required. No additional product modeling changes are required to support multi-root policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The current scope of the multi-root policy lifecycle includes policy issuance, endorsement, renewal and bulk renewal operations.

- **[Determine the Policy Lifecycle at Issuance](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_determine_policy_lifecycle.htm&release=264.0.0&type=5)**  
    At the time of policy issuance, you must decide whether the policy should follow a single-root or multi-root lifecycle. This decision applies even when the quote contains only one product.
- **[Differences Between Single and Multi Root Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_difference_single_and_multi_root.htm&release=264.0.0&type=5)**  
    Compare single-root and multi-root policies to understand the differences in structure, lifecycle, and product management.
- **[Quoting and Rating Key Considerations](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_quoting_and_rating_considerations.htm&release=264.0.0&type=5)**  
    Understand how quoting, pricing, and underwriting work in multi-root quotes, including product configuration, pricing aggregation, instance key rules, and rule evaluation behavior.
- **[Policy Management Key Considerations](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_policy_management_considerations.htm&release=264.0.0&type=5)**  
    Understand how multi-root policies handle lifecycle operations, financial rollups, asynchronous processing, structure rules, and configuration behavior across parent and child policies.
- **[Understand Reprice All in Insurance Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_reprice_all_quotes.htm&release=264.0.0&type=5)**  
    Recalculate pricing across all products in an insurance quote to produce accurate quote-level aggregates and pricing results.

#### See Also

- [Multi-Root Policy Issuance API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_multi_root_issue_policy.htm)
- [Multi-Root Policy Endorsement API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_multi_root_endorsement_policy.htm)
- [Multi-Root Policy Renewal API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_policy_multi_root_renew.htm)
- [Issue Multi-Root Insurance Policy Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_issue_multi_root_insurance_policy.htm)
- [Endorse Multi-Root Insurance Policy Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_endorse_multi_root_insurance_policy.htm)
- [Renew Multi-Root Insurance Policy Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_renew_multi_root_insurance_policy.htm)