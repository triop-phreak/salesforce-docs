---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0064e5b7787aced5efea83f59b3ecb17bde210d6caf6fa3f777cc1e39215ffca
title: Usage-Based Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amending_rates_and_grants_on_usage_based_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amending_rates_and_grants_on_usage_based_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb6e86920da074ff36cb5ef847522f138116412683b26c95ce9e64524e41d555
description: Manage rates, grants, and quantities throughout a usage-based asset's lifecycle. Choose whether renewal quotes carry forward negotiated terms or use current catalog values.
products:
  - Revenue Cloud
release: "264"
---
# Usage-Based Assets

Manage rates, grants, and quantities throughout a usage-based asset's lifecycle. Choose whether renewal quotes carry forward negotiated terms or use current catalog values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</td></tr></tbody></table>

## Benefits of Usage Management

Negotiation flexibility

Sales reps view and directly edit both default catalog rates and previously negotiated rates.

Auditability

An asset-level audit trail tracks all modifications to provide a clear history of changes.

Lifecycle support

Sales teams effectively negotiate new rates, grants, and quantities during early and on-time renewals.

Renewal continuity

Carry negotiated rates and negotiated grant quantities over to renewal quotes instead of reentering them for each term.

- **[Amend a Usage-Based Product](https://help.salesforce.com/s/articleView?id=ind.qocal_amend_a_usage_based_product.htm&release=264.0.0&type=5)**  
    Change the rates, grants, or quantities of an existing asset to reflect new customer agreements.
- **[Proration for Usage Amendments and Cancellations](https://help.salesforce.com/s/articleView?id=ind.qocal_renewal_of_a_usage_based_product.htm&release=264.0.0&type=5)**  
    Understand how the system recalculates grants when you change quantities or cancel services early.
- **[Retain Negotiated Rates and Grants on Renewal](https://help.salesforce.com/s/articleView?id=ind.qocal_retain_negotiated_rates_and_grants_on_renewal.htm&release=264.0.0&type=5)**  
    To keep a customer's negotiated usage terms on a renewal quote, set the asset's Pricing Source to Last Transaction before renewal. This configuration applies separately to each asset. If Pricing Source is blank or uses catalog pricing, the renewal quote uses active catalog rates and grants.
- **[Renew Usage-Based Assets Early](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_usage_based_assets_early.htm&release=264.0.0&type=5)**  
    Change pricing on an active usage-based asset before the asset's end date by setting a new renewal term and negotiating rates and grants.
- **[Renew Expired Usage-Based Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_expired_usage_based_assets.htm&release=264.0.0&type=5)**  
    Continue a customer's subscription after a usage-based asset expires by setting a new renewal term and negotiating rates and grants.
- **[On-Time Renewals](https://help.salesforce.com/s/articleView?id=ind.qocal_usage_on_time_renewals.htm&release=264.0.0&type=5)**  
    An on-time renewal starts a new term immediately after the current term ends, without a gap between terms.