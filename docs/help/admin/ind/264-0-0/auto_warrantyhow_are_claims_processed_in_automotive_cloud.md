---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1827cf37176977c3429bab0235954e51ae0d27dfd48bcd4a7b21b2285afe3346
title: How Are Claims Processed in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantyhow_are_claims_processed_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantyhow_are_claims_processed_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab3efb2ea6d4ae06660f23db493411d7b9352dd2d013c920e642f24aad9e7a75
description: Understand how claims are managed in Automotive Cloud. Dealers can use the Experience Cloud site to submit claim records, or manufacturers can create them on the dealer’s behalf. The claim adjudicators then assess and inspect the claims against the established warranty terms, code sets, and service standards. Finally, the claim amounts are updated and adjusted and dealers can track the status of their claim along with the final amounts from the Experience Cloud site.
products:
  - Automotive
release: "264"
---
# How Are Claims Processed in Automotive Cloud

Understand how claims are managed in Automotive Cloud. Dealers can use the Experience Cloud site to submit claim records, or manufacturers can create them on the dealer’s behalf. The claim adjudicators then assess and inspect the claims against the established warranty terms, code sets, and service standards. Finally, the claim amounts are updated and adjusted and dealers can track the status of their claim along with the final amounts from the Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Types of Records Submitted By Dealers

The following records are submitted by dealers along with documents such as payment invoices for labor expenses incurred, and proof-of sales for replacement parts purchased.

- To record high-level information about a warranty claim, dealers create a claim.
- To record information about the work to be performed on a defective asset, dealers create a claim item.
- To record information about a causal part in a defective asset, dealers create a claim coverage.
- To record information about an expense, labor service, or part replacement for a causal part in a defective asset, dealers create a claim coverage payment detail.
- To associate a stakeholder with a warranty claim, dealers create a claim participant.

## Key Attributes Validated During Adjudication

Whether claim adjudicators manually process claims, or use the automated adjudication process, the claim information is validated against warranty rules and service standards. For example, you can define rules in the automated process or instruct the adjudicators to check claims based on the following criteria:

- Products or their components, such as products, product families, assets, or product related materials
- Existing warranty coverages, such as the asset warranties related to an asset
- Entitlements offered by existing warranties, such as labor covered, parts covered, and expenses covered in warranty terms or warranty term coverages
- Duration of existing warranties, such as the duration of the asset warranties, warranty terms, and warranty term coverages
- Significant dates, such as the repair date and fault date of the claim item
- Condition of the asset, such as its usage, causal part, or fault code
- Claimed amount for expenses, labor services, or part replacements