---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98cc33d8902fc149ff54890c589c0201177cd4d65633525f9d1b07956ea1c42
title: Claimant Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claimant_spec_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claimant_spec_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72bf8b65142a86ce56e8319cdc02266f80b23e2ada615192654ecf3a01eb4347
description: This spec describes people involved in the claim who suffered a loss and are seeking coverage for that loss.
products:
  - Insurance
release: "264"
---
# Claimant Spec

This spec describes people involved in the claim who suffered a loss and are seeking coverage for that loss.

The Claimant involved party spec has the following name and code:

- Name: **Claimant**
- Code: **claimClaimantPerson**

Claimant includes attributes from the following attribute categories:

- Claim Item
- Claim Party
- Person

Values for these attributes get collected by the Claim FNOL flow or are pulled from other objects, such as the Policies (Asset) object or the Account object. Some values for the Claimant may not be entered until later in the claims adjudication on the Claims Adjuster Workbench.

Each attribute is configured for this involved party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane.

![The Product UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-0ff4d7cc-6e3c-d9be-56f9-466be9e44fad-en.png)