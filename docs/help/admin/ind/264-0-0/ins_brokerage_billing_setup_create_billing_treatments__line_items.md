---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5e8df0dfd16ce842f26822f743b58e67cc10140fc8b1cd9a1f00b93ab8700f4
title: Create Billing Treatments and Billing Treatment Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_create_billing_treatments__line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_create_billing_treatments__line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9006d31967d1f38c6277484589d37d8d451bd749c0b17e4e19718402edd4151d
description: Billing Treatments define the billing behavior for insurance policies. They determine when charges, such as premium and fee, are invoiced and how invoice amounts are calculated over the duration of a policy.
products:
  - Insurance
release: "264"
---
# Create Billing Treatments and Billing Treatment Items

Billing Treatments define the billing behavior for insurance policies. They determine when charges, such as premium and fee, are invoiced and how invoice amounts are calculated over the duration of a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Billing Treatment Items are child records of a Billing Treatment. They control how the total charge amount is distributed across billing schedules over the lifecycle of the policy and drive how billing schedules are generated.

## Billing Treatments in Agency Billing

In Agency Billing, multiple Billing Treatments are typically configured to support different billing models, such as:

- Advance Billing: Invoices charges before the billing period.
- Arrears Billing: Invoices charges after the billing period.
- Milestone (Hybrid) Billing: Invoice charges as per milestones created.

## Advance and Arrears Billing Behavior

- Advance Billing calculates invoice amounts up to one day before the next invoice date. For example, if an invoice is generated on May 7 and the next invoice date is June 7, the invoice generated on May 7 includes charges calculated through June 6.
- Arrears Billing calculates invoice amounts through the invoice date itself. Using the same example, the invoice generated on May 7 includes charges calculated through May 7.

## Billing Treatment Items

For each Billing Treatment, you define corresponding Billing Treatment Items. These Billing Treatment Items determine how charges are split and scheduled for invoicing. Billing Treatments must be activated before they can be used in policy billing. For most insurance use cases, Advance Billing is preferred. You can configure the Advance Billing Treatment as the organization default. You can override the default Billing Treatment when configuring billing for individual insurance policies, allowing flexibility to support different billing models as needed. For more information, see [Create Billing Treatments and Treatment Items](https://help.salesforce.com/s/articleView?id=ind.billing_policies_and_treatments_create.htm&type=5&language=en_US).