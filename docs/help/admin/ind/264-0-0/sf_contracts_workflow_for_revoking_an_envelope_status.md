---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72bd53cbf49cadc3f2dc6cb12d15e4bd86fd0c62cd0b62a3ec0b5738eecd2bd5
title: Workflow for Revoking an Envelope Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_for_revoking_an_envelope_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_revoking_an_envelope_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0911aaa430658c9a29723997bfc5bbec7cc6919fa45667cfb06364e3719820c
description: Salesforce Contracts renders Revoke Envelope Status flow when request for revoking e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow for Revoking an Envelope Status

Salesforce Contracts renders Revoke Envelope Status flow when request for revoking e-signature.

You can use the “Revoke Signature” action to revoke the signature request that was sent to the recipient when the contract document is in Awaiting Signature state.

![Revoke Signature action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_revoke_signature.png)

Revoke Signature action voids all the docusign envelopes previously sent for the document and terminates the e-signing process. The signature becomes null and void and the document version is unlocked. The contract status changes to ‘Negotiating’ and ‘Send for Signature’ button is enabled.