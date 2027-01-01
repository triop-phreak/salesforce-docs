---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06956484897e0db2cd8ea3c3f2309150cac542eb5a26b260a19a956fd5d49734
title: Tax Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_tax_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_tax_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64561ebe87e44ff37c8bf11419e7047d1c3a2bade51b0dadb98eedc94767857c
description: In Agency Billing, taxes are modeled using Insurance Policy Surcharge records and are applied during billing. The billing system distributes these tax amounts across invoices based on the selected billing model, such as one-time, term-based, or milestone (hybrid) billing, while considering proration and rounding rules.
products:
  - Insurance
release: "264"
---
# Tax Configuration

In Agency Billing, taxes are modeled using Insurance Policy Surcharge records and are applied during billing. The billing system distributes these tax amounts across invoices based on the selected billing model, such as one-time, term-based, or milestone (hybrid) billing, while considering proration and rounding rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Tax billing behavior is also influenced by the Product Selling Model (PSM) associated with the surcharge or its parent. If the Product Selling Model on a tax surcharge is left blank, the system inherits the Product Selling Model from the parent policy component and prorates or applies tax accordingly. If a Product Selling Model is specified on the surcharge, it must either match the parent’s Product Selling Model or be set to One Time to support upfront tax collection in hybrid billing scenarios.

## Tax Engine Configuration

Agency Billing uses the Insurance Tax Proration engine to apply and distribute taxes during invoice generation. For one-time billing, the full tax amount is applied at once. For term-based billing, tax is prorated across billing periods. For hybrid (milestone) billing, the engine supports both upfront tax collection and distribution of tax across milestones, depending on how billing treatments and Product Selling Models are configured on the tax surcharge and/ or its parent. For more information, see [Configure Tax Calculation for Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration_engine.htm&type=5&language=en_US).

## Tax Policies and Treatments

Tax policies and tax treatments control how taxes participate in billing. For insurance use cases, configure a tax treatment with Is Taxable enabled and select Insurance Tax Proration as the tax engine. In hybrid billing, billing treatments on the tax surcharge determine whether tax is billed upfront (using a 100% billing treatment item aligned with the parent) or split across milestones (by inheriting the parent billing treatment). See [Create Tax Policies and Treatments](https://help.salesforce.com/s/articleView?id=ind.billing_tax_policies_and_treatments_create.htm&type=5&language=en_US) to know how.

## Default Tax Treatment

You can set the pass-through Tax Treatment as the organization default. This default is applied during billing unless a different Tax Treatment is explicitly selected when configuring billing for a policy.