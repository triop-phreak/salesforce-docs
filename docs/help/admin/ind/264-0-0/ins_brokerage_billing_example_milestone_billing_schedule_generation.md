---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daaea69c9072984a959665b43e3561777ed14068160fd0a2e8e56cea3c94921b
title: "Example: Milestone-Based Billing Schedule Generation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_example_milestone_billing_schedule_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_example_milestone_billing_schedule_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38ec5381cde609734b3a20fa0712dd407f80153b42a477aa19f9ab3eeb535ea6
description: This example illustrates how milestone-based billing schedules are generated during policy issuance using inherited and overridden billing treatments.
products:
  - Insurance
release: "264"
---
# Example: Milestone-Based Billing Schedule Generation

This example illustrates how milestone-based billing schedules are generated during policy issuance using inherited and overridden billing treatments.

A policy includes two coverages:

- Dental coverage
    - Term premium: 2,400
- Vision coverage
    - Term premium: 1,200
    - Term fee: 120

The billing treatment configuration is as follows:

- A 60/30/10 billing treatment is defined at the policy level.
- The Vision coverage is not explicitly associated with a billing treatment and therefore inherits the 60/30/10 split from the policy header.
- The Dental coverage is explicitly associated with a 50/30/20 billing treatment and overrides the policy-level configuration.

As a result:

- Vision premium and fee amounts are billed using the 60/30/10 milestone structure.
- Dental premium amounts are billed using the 50/30/20 milestone structure.

## Generated Billing Schedules

Vision Coverage

- Total Amount: 1,200
- Billing Treatment: 60/30/10

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Milestone</strong></td><td class="slds-cell-wrap"><strong>Percentage</strong></td><td class="slds-cell-wrap"><strong>Amount</strong></td><td class="slds-cell-wrap"><strong>Billing Schedule Date</strong></td></tr><tr class=""><td class="slds-cell-wrap">Down Payment</td><td class="slds-cell-wrap">60%</td><td class="slds-cell-wrap">720</td><td class="slds-cell-wrap">January 6</td></tr><tr class=""><td class="slds-cell-wrap">Installment 2</td><td class="slds-cell-wrap">30%</td><td class="slds-cell-wrap">360</td><td class="slds-cell-wrap">February 1</td></tr><tr class=""><td class="slds-cell-wrap">Installment 3</td><td class="slds-cell-wrap">10%</td><td class="slds-cell-wrap">120</td><td class="slds-cell-wrap">July 1</td></tr></tbody></table>

Dental Coverage

- Total Amount: 2,400
- Billing Treatment: 50/30/20

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Milestone</strong></td><td class="slds-cell-wrap"><strong>Percentage</strong></td><td class="slds-cell-wrap"><strong>Amount</strong></td><td class="slds-cell-wrap"><strong>Billing Schedule Date</strong></td></tr><tr class=""><td class="slds-cell-wrap">Installment 1</td><td class="slds-cell-wrap">50%</td><td class="slds-cell-wrap">1,200</td><td class="slds-cell-wrap">January 6</td></tr><tr class=""><td class="slds-cell-wrap">Installment 2</td><td class="slds-cell-wrap">30%</td><td class="slds-cell-wrap">720</td><td class="slds-cell-wrap">February 1</td></tr><tr class=""><td class="slds-cell-wrap">Installment 3</td><td class="slds-cell-wrap">20%</td><td class="slds-cell-wrap">480</td><td class="slds-cell-wrap">July 1</td></tr></tbody></table>