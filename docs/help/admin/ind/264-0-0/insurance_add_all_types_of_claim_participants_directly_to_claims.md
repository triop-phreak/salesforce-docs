---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff7c725e461921eb163bd0769921cb3b9da454aaec628068c3ec60722aa12bd5
title: Add All Types of Claim Participants Directly to Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_all_types_of_claim_participants_directly_to_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_all_types_of_claim_participants_directly_to_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61cc63e22293e801b5c212bd2b9e3fcd53bee5d9047e8f11d11507c70041dc4f
description: Add any claim participant to a claim regardless of the participant’s role or involvement. This includes auto body shops, physicians, and other claim participants that aren’t associated with any of the claim’s involved items. Add these claim participants using the same service you use to create and update claims.
products:
  - Insurance
release: "264"
---
# Add All Types of Claim Participants Directly to Claims

Add any claim participant to a claim regardless of the participant’s role or involvement. This includes auto body shops, physicians, and other claim participants that aren’t associated with any of the claim’s involved items. Add these claim participants using the same service you use to create and update claims.

This applies to the Salesforce FSC Claim object, not the Vlocity InsuranceClaim object.

**Where:** Available in Summer '22 and later releases.

**How:** Specify participant details in the `additionalClaimParticipants` node in input JSON for the `InsClaimService: createUpdateClaim` service.

## See Also

[InsClaimService:createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.")