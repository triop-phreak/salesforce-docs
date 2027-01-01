---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d91488cfc2c2fb308f6c853d60f8f4ddac740cf418bfeaf78d4dda1b202e90
title: Authorize Claim Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_authorize_claim_payments_2201.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_authorize_claim_payments_2201.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f45c7269874157d2659963fdb84f07c9870cb46155963da1d2d3978e37ef2a47
description: Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, an approval process is triggered for the claim and it goes to a Claim Manager.
products:
  - Insurance
release: "264"
---
# Authorize Claim Payments

Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, an approval process is triggered for the claim and it goes to a Claim Manager.

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application.

**Who:** This feature is available to the Claim Approvers, Claim Adjusters, Senior Claim Handlers and Team Leaders.

**Why:** Make approvals easier by following the guided workflow to approve the claim payments. Make claim handling more efficient by Claim adjusters can save time but quickly creating initiating recovery directly from the claim record.

**How:** The claim recovery workflow is built using the claim coverage Integration Procedure. You can find this OmniScript in OmniStudio Integration Procedures under:

- Type/Subtype: ins/ClaimCoverage
- Integration Procedure Name: claim coverage