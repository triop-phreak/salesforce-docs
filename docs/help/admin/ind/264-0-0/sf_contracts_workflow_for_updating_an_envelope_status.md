---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c810df0d14549aa813c76617851e304f64e7137cb2f1b6a780c82d4a6c71c3a
title: Workflow for Updating an Envelope Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_for_updating_an_envelope_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_updating_an_envelope_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31622ddf2d61ea096e08fabe8c0114689dfaab5ca5763dbaf995a563724d6ec7
description: Salesforce Contracts renders Update Envelope Status flow when submitted for e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow for Updating an Envelope Status

Salesforce Contracts renders Update Envelope Status flow when submitted for e-signature.

When the contract is in Awaiting Signature state, you can either update the envelope status on demand or wait for the scheduled job to query docusign to verify whether the e-signature envelope was signed or declined by the signers.

To update the envelope status manually:

- When you click **Update Envelope Status**, the Update Envelope Status Action is executed. Then, the Envelope Status modal opens and shows the envelope ID, subject, and status, along with the signing order, status, and last updated time for each recipient.
    
    ![Update Envelope Status action button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_update_envelope.png)
- If envelope is signed, the contract state changes to Signed and the pdf version of the signed document is generated with the prefix ‘signed’.
- If any of the signers decline to sign then the state will be changed to Signature Declined.

For more information on scheduling a docusign job, see [Schedule a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_schedule_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5 "Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.").