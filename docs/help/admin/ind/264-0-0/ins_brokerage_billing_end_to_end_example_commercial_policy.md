---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c42f54528b0ce02c614a3c04b8096fce85f3994de4df1f731245935fd367d6
title: "End-to-End Example: Agency-Billed Commercial Policy for Petromax Carburettor"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_end_to_end_example_commercial_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_end_to_end_example_commercial_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087927f99d4979487da5a0ce5f76ec1d766487d14c5bd678dc5e484c46ad9e37
description: This example follows a single customer from policy creation through payment settlement, showing what data exists at each stage and how amounts move.
products:
  - Insurance
release: "264"
---
# End-to-End Example: Agency-Billed Commercial Policy for Petromax Carburettor

This example follows a single customer from policy creation through payment settlement, showing what data exists at each stage and how amounts move.

**Customer and Business Context**

Petromax Carburettor is a B2B manufacturer of automobile spare parts. The company operates a factory with multiple machines, including CNC lathes and die-casting machines, and employs approximately 2,500 people.

Petromax approaches Agent Sync Brokerages to purchase a Commercial Liability insurance policy. The policy must cover:

- Enterprise-wide liabilities
- Product- and equipment-related risks for specific machines

The carrier is Cumulus Insurance, and the agreed billing model is Agency Billing, meaning the broker manages invoicing and payments.

**Policy Overview**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Attribute</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Policy Number</td><td class="slds-cell-wrap">MX430-1121</td></tr><tr class=""><td class="slds-cell-wrap">Policy Type</td><td class="slds-cell-wrap">Commercial Liability</td></tr><tr class=""><td class="slds-cell-wrap">Effective Date</td><td class="slds-cell-wrap">1 Jan 2026</td></tr><tr class=""><td class="slds-cell-wrap">Expiration Date</td><td class="slds-cell-wrap">31 Dec 2026</td></tr><tr class=""><td class="slds-cell-wrap">Billing Responsibility</td><td class="slds-cell-wrap">Agent Sync Brokerages</td></tr><tr class=""><td class="slds-cell-wrap">Billing Model</td><td class="slds-cell-wrap">Agency Billing</td></tr></tbody></table>

The policy spans a full one-year term. All components inherit this duration.

**Enterprise-Level Coverages**

Petromax requires liability coverages that apply across the organization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Coverage</strong></td><td class="slds-cell-wrap"><strong>Annual Premium (Standard Premium)</strong></td><td class="slds-cell-wrap"><strong>Tax (Surcharge Amount)</strong></td></tr><tr class=""><td class="slds-cell-wrap">Errors &amp; Omissions</td><td class="slds-cell-wrap">12,000</td><td class="slds-cell-wrap">1,200</td></tr><tr class=""><td class="slds-cell-wrap">General Liability (Tax 1)</td><td class="slds-cell-wrap">10,000</td><td class="slds-cell-wrap">500</td></tr><tr class=""><td class="slds-cell-wrap">General Liability (Tax 2)</td><td class="slds-cell-wrap">10,000</td><td class="slds-cell-wrap">600</td></tr><tr class=""><td class="slds-cell-wrap">Other Liabilities</td><td class="slds-cell-wrap">6,000</td><td class="slds-cell-wrap">550</td></tr></tbody></table>

Each tax is modeled as a separate surcharge associated with its coverage.

**Asset-Specific Risk Coverage**

Petromax also insures two machines individually because they carry product and operational risk.

Asset: CNC Lathe AF05032

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Coverage</strong></td><td class="slds-cell-wrap"><strong>Annual Premium (Standard Premium)</strong></td><td class="slds-cell-wrap"><strong>Tax (Surcharge Amount)</strong></td></tr><tr class=""><td class="slds-cell-wrap">Product Liability</td><td class="slds-cell-wrap">1,200</td><td class="slds-cell-wrap">120</td></tr><tr class=""><td class="slds-cell-wrap">Equipment Breakdown</td><td class="slds-cell-wrap">600</td><td class="slds-cell-wrap">60</td></tr></tbody></table>

Asset: Die Casting Machine

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Coverage</strong></td><td class="slds-cell-wrap"><strong>Annual Premium (Standard Premium)</strong></td><td class="slds-cell-wrap"><strong>Tax (Surcharge Amount)</strong></td></tr><tr class=""><td class="slds-cell-wrap">Product Liability</td><td class="slds-cell-wrap">1,000</td><td class="slds-cell-wrap">100</td></tr><tr class=""><td class="slds-cell-wrap">Equipment Breakdown</td><td class="slds-cell-wrap">450</td><td class="slds-cell-wrap">40</td></tr></tbody></table>

Each asset has its own coverage records, even when coverage names are identical.

**Annual Policy Totals**

Once all coverages and surcharges are in place, the policy represents the following annual amounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Amount Type</strong></td><td class="slds-cell-wrap"><strong>Total</strong></td></tr><tr class=""><td class="slds-cell-wrap">Total Premium</td><td class="slds-cell-wrap">31,250</td></tr><tr class=""><td class="slds-cell-wrap">Total Tax</td><td class="slds-cell-wrap">3,170</td></tr><tr class=""><td class="slds-cell-wrap">Total with Tax</td><td class="slds-cell-wrap">34,420</td></tr></tbody></table>

**Billing Configuration Chosen for the Policy**

Agent Sync configures billing for Petromax as follows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Configuration</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Product Selling Model</td><td class="slds-cell-wrap">Term Based – Monthly</td></tr><tr class=""><td class="slds-cell-wrap">Bill Day of Month</td><td class="slds-cell-wrap">10</td></tr><tr class=""><td class="slds-cell-wrap">Billing Timing</td><td class="slds-cell-wrap">In Advance</td></tr><tr class=""><td class="slds-cell-wrap">Proration Policy</td><td class="slds-cell-wrap">Equal distribution, remainder added to last</td></tr><tr class=""><td class="slds-cell-wrap">Payment Term</td><td class="slds-cell-wrap">Net 30</td></tr><tr class=""><td class="slds-cell-wrap">Legal Entity</td><td class="slds-cell-wrap">US Legal Entity</td></tr></tbody></table>

Because of the Bill Day of Month, the policy produces 13 billing periods.

**Billing Period Timeline**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Period</strong></td><td class="slds-cell-wrap"><strong>Start Date</strong></td><td class="slds-cell-wrap"><strong>End Date</strong></td></tr><tr class=""><td class="slds-cell-wrap">1</td><td class="slds-cell-wrap">1 Jan 2026</td><td class="slds-cell-wrap">9 Jan 2026</td></tr><tr class=""><td class="slds-cell-wrap">2</td><td class="slds-cell-wrap">10 Jan 2026</td><td class="slds-cell-wrap">9 Feb 2026</td></tr><tr class=""><td class="slds-cell-wrap">…</td><td class="slds-cell-wrap">…</td><td class="slds-cell-wrap">…</td></tr><tr class=""><td class="slds-cell-wrap">13</td><td class="slds-cell-wrap">10 Dec 2026</td><td class="slds-cell-wrap">31 Dec 2026</td></tr></tbody></table>

**Billing Breakdown: Other Liabilities Coverage**

Other Liabilities Coverage is billed monthly across all billing periods.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Annual Amount</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Premium</td><td class="slds-cell-wrap">6,000</td></tr><tr class=""><td class="slds-cell-wrap">Tax</td><td class="slds-cell-wrap">550</td></tr><tr class=""><td class="slds-cell-wrap">Billing Periods</td><td class="slds-cell-wrap">13</td></tr></tbody></table>

Per-Period Amounts

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Type</strong></td><td class="slds-cell-wrap"><strong>Calculation</strong></td><td class="slds-cell-wrap"><strong>Amount</strong></td></tr><tr class=""><td class="slds-cell-wrap">Premium</td><td class="slds-cell-wrap">6,000 ÷ 13</td><td class="slds-cell-wrap">461.54</td></tr><tr class=""><td class="slds-cell-wrap">Tax</td><td class="slds-cell-wrap">550 ÷ 13</td><td class="slds-cell-wrap">42.31</td></tr></tbody></table>

Any rounding difference is adjusted in the final billing period.

**First Invoice Generation**

Agent Sync generates the first invoice shortly after policy issuance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Parameter</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Target Date</td><td class="slds-cell-wrap">2 Jan 2026</td></tr><tr class=""><td class="slds-cell-wrap">Invoice Date</td><td class="slds-cell-wrap">30 Nov 2025</td></tr><tr class=""><td class="slds-cell-wrap">Invoice Status</td><td class="slds-cell-wrap">Posted</td></tr></tbody></table>

Only the first billing period is included.

**Invoice Lines (Other Liabilities)**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Charge Type</strong></td><td class="slds-cell-wrap"><strong>Amount</strong></td></tr><tr class=""><td class="slds-cell-wrap">Premium</td><td class="slds-cell-wrap">461.54</td></tr><tr class=""><td class="slds-cell-wrap">Tax</td><td class="slds-cell-wrap">42.31</td></tr></tbody></table>

Invoice Totals

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Field</strong></td><td class="slds-cell-wrap"><strong>Amount</strong></td></tr><tr class=""><td class="slds-cell-wrap">Total Charges</td><td class="slds-cell-wrap">461.54</td></tr><tr class=""><td class="slds-cell-wrap">Total Tax</td><td class="slds-cell-wrap">42.31</td></tr><tr class=""><td class="slds-cell-wrap">Total with Tax</td><td class="slds-cell-wrap">503.85</td></tr></tbody></table>

Billing Schedule State After First Invoice

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Field</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Billed Amount</td><td class="slds-cell-wrap">461.54</td></tr><tr class=""><td class="slds-cell-wrap">Remaining Amount</td><td class="slds-cell-wrap">5,538.46</td></tr><tr class=""><td class="slds-cell-wrap">Next Billing Date</td><td class="slds-cell-wrap">10 Jan 2026</td></tr></tbody></table>

The billing window advances to the next period.

**Generating a Multi-Period Invoice (Through March)**

Agent Sync later generates another invoice covering multiple periods.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Parameter</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Target Date</td><td class="slds-cell-wrap">20 Mar 2026</td></tr><tr class=""><td class="slds-cell-wrap">Invoice Date</td><td class="slds-cell-wrap">10 Dec 2025</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Result</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Coverages</td><td class="slds-cell-wrap">7</td></tr><tr class=""><td class="slds-cell-wrap">Billing Periods Included</td><td class="slds-cell-wrap">3</td></tr><tr class=""><td class="slds-cell-wrap">Invoice Lines</td><td class="slds-cell-wrap">21</td></tr></tbody></table>

**Payment Method Setup**

Petromax provides a credit card for payment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Item</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Payment Method</td><td class="slds-cell-wrap">Saved Credit Card (Stripe – Test)</td></tr><tr class=""><td class="slds-cell-wrap">Application Level</td><td class="slds-cell-wrap">Invoice Line</td></tr><tr class=""><td class="slds-cell-wrap">Payment Schedule</td><td class="slds-cell-wrap">Auto-generated</td></tr></tbody></table>

**Payment Processing**

A payment run is executed on 19 Jan 2026.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Field</strong></td><td class="slds-cell-wrap"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap">Payment Amount</td><td class="slds-cell-wrap">2,647.70</td></tr><tr class=""><td class="slds-cell-wrap">Impact Amount</td><td class="slds-cell-wrap">-2,647.70</td></tr><tr class=""><td class="slds-cell-wrap">Result</td><td class="slds-cell-wrap">Successful</td></tr></tbody></table>

**Payment Application Across Invoice Lines**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Step</strong></td><td class="slds-cell-wrap"><strong>Invoice Line</strong></td><td class="slds-cell-wrap"><strong>Applied Amount</strong></td><td class="slds-cell-wrap"><strong>Remaining Balance</strong></td></tr><tr class=""><td class="slds-cell-wrap">1</td><td class="slds-cell-wrap">Errors &amp; Omissions</td><td class="slds-cell-wrap">1,015.39</td><td class="slds-cell-wrap">1,632.31</td></tr><tr class=""><td class="slds-cell-wrap">2</td><td class="slds-cell-wrap">General Liability</td><td class="slds-cell-wrap">853.84</td><td class="slds-cell-wrap">778.47</td></tr><tr class=""><td class="slds-cell-wrap">3</td><td class="slds-cell-wrap">Other Liabilities</td><td class="slds-cell-wrap">503.85</td><td class="slds-cell-wrap">274.62</td></tr><tr class=""><td class="slds-cell-wrap">4</td><td class="slds-cell-wrap">Product Liability (Lathe)</td><td class="slds-cell-wrap">101.54</td><td class="slds-cell-wrap">173.08</td></tr><tr class=""><td class="slds-cell-wrap">5</td><td class="slds-cell-wrap">Equipment Breakdown (Lathe)</td><td class="slds-cell-wrap">84.61</td><td class="slds-cell-wrap">88.47</td></tr><tr class=""><td class="slds-cell-wrap">6</td><td class="slds-cell-wrap">Product Liability (Die Casting)</td><td class="slds-cell-wrap">50.77</td><td class="slds-cell-wrap">37.70</td></tr><tr class=""><td class="slds-cell-wrap">7</td><td class="slds-cell-wrap">Equipment Breakdown (Die Casting)</td><td class="slds-cell-wrap">37.70</td><td class="slds-cell-wrap">0.00</td></tr></tbody></table>

**Final Outcome**

Petromax Carburettor receives a fully issued Commercial Liability policy covering enterprise risks and machine-specific exposures for the 2026 term.

Agent Sync Brokerages generates invoices, collects payment, and settles all billed amounts under the Agency Billing model.

All billing schedules advance correctly, payments are applied at the invoice-line level, and the account balance reaches zero.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Item</strong></td><td class="slds-cell-wrap"><strong>Status</strong></td></tr><tr class=""><td class="slds-cell-wrap">Policy</td><td class="slds-cell-wrap">Issued</td></tr><tr class=""><td class="slds-cell-wrap">Invoices</td><td class="slds-cell-wrap">Generated</td></tr><tr class=""><td class="slds-cell-wrap">Payments</td><td class="slds-cell-wrap">Applied</td></tr><tr class=""><td class="slds-cell-wrap">Outstanding Balance</td><td class="slds-cell-wrap">0.00</td></tr><tr class=""><td class="slds-cell-wrap">Billing Schedules</td><td class="slds-cell-wrap">Advanced</td></tr></tbody></table>