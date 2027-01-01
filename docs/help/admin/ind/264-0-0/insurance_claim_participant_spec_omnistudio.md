---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5126517bcf1bb92a8999731f59d4b364b731a794533621ead5c9442ac565b31
title: Claim Participant Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_participant_spec_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_participant_spec_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd9c8f46f1b862a2fd47fe408d733e600e34ce921f02aaddc311bbd2e3d4df0d
description: This spec is used by claims to describe people involved in the claim who are participants in the claim, but not claimants who suffered a loss.
products:
  - Insurance
release: "264"
---
# Claim Participant Spec

This spec is used by claims to describe people involved in the claim who are participants in the claim, but not claimants who suffered a loss.

The Claim Participant claim injury spec has the following name and code:

- Name: Claim Participant
- Product Code: claimParticipantPerson

Claim Participant includes attributes from the following attribute categories:

- Claim Party
- Person

Values for these attributes get collected by the Claim FNOL flow. Some values for the Claim Participant may not be entered until later in the claims adjudication on the Claims Adjuster Workbench.

Each attribute is configured for this involved party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane.

![The Attributes tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-c41b91a2-4512-29a1-47ea-3da35503dd50-en.png)