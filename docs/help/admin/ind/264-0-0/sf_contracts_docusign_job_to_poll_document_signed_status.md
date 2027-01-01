---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e7768f620eacb2cb4b8c0c5bc92903b6b4a22fd0bc1cdf81ce40dd450ea3703
title: DocuSign Job to Poll for Document Signed Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docusign_job_to_poll_document_signed_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docusign_job_to_poll_document_signed_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e312bec7bc0d0b5c3b0d8b3f7c4fe193dbc29d8ac91de5519ffc7f46ea96ab71
description: Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# DocuSign Job to Poll for Document Signed Status

Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.

If you schedule a class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. For more information, see [Schedule a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_schedule_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5 "Salesforce Contracts provides an Apex class called EnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the e-signature process.").