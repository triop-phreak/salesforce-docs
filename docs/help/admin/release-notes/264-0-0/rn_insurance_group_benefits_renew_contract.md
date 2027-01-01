---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e6192d4781791d27a4e8d0bea56c0a430d2f290a645893cc49c06160923c2c4
title: Renew Expiring Group Insurance Contracts for a New Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_renew_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_renew_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57aabe3cbaa1f5d264b25f6801bad7d3a546a1da2a52a213b53265b544758915
description: Your reps can prepare a renewal quote for an expiring contract, carry forward unchanged contract terms and member benefits, and update terms agreed with the employer for the next benefit year. They can apply negotiated loyalty pricing and renewal-effective taxes and fees. They can also reflect approved benefit-class changes and apply coverage eligibility based on how long the group has been associated with the carrier and regulatory compliance or offerings. After the renewal terms are finalized, automate contract creation for the next period and link it to the prior contract for auditability.
products:
  - Cross Cloud
release: "264"
---
# Renew Expiring Group Insurance Contracts for a New Term

Your reps can prepare a renewal quote for an expiring contract, carry forward unchanged contract terms and member benefits, and update terms agreed with the employer for the next benefit year. They can apply negotiated loyalty pricing and renewal-effective taxes and fees. They can also reflect approved benefit-class changes and apply coverage eligibility based on how long the group has been associated with the carrier and regulatory compliance or offerings. After the renewal terms are finalized, automate contract creation for the next period and link it to the prior contract for auditability.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How**: Use the Generate Quote from Insurance Contract API or set up a screen flow that invokes the Create Quote from Insurance Contract invocable action to generate a renewal quote. Stage the renewed terms and reprice the quote. Use the Renew Contract API or set up a screen flow that invokes the Renew Insurance Contract invocable action to finalize the quote and create the contract for the next term.