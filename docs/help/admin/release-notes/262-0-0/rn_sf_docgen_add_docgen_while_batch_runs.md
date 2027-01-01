---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb13ccf7acef5f68070491756c0d1c090803e54715adec09b9c4afc13dff2e6e
title: Add Document Generation Process Requests to Active Batches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_docgen_add_docgen_while_batch_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_docgen_add_docgen_while_batch_runs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc0f7ce520cfc9a2cf23d957cf0a4a37d38dfa323a5d02b427515884f03af66
description: Add Document Generation Process (DGP) requests to a Document Generation Batch Process (DGBP) even after the batch starts running. Continue updating batches in New, In Progress, or Queued status without waiting for the batches to complete. This enhancement provides flexibility for large or evolving workloads, and it reduces the requirement to recreate batches. You can’t update a DGBP with additional DGPs after the batch status changes to completed. Previously, you could only update batches in the new state.
products:
  - Cross Cloud
release: "262"
---
# Add Document Generation Process Requests to Active Batches

Add Document Generation Process (DGP) requests to a Document Generation Batch Process (DGBP) even after the batch starts running. Continue updating batches in New, In Progress, or Queued status without waiting for the batches to complete. This enhancement provides flexibility for large or evolving workloads, and it reduces the requirement to recreate batches. You can’t update a DGBP with additional DGPs after the batch status changes to completed. Previously, you could only update batches in the new state.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Events Starter Pack license, and the Revenue Cloud Advanced or Revenue Cloud Billing license.

**How:** Create a document generation request and associate it with an existing batch by using the Document Generation Batch Process field. The batch processes newly added requests automatically, even when queued or in progress.

#### See Also

- [_Salesforce Help_: Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_document_generation_batch_process.htm&type=5&language=en_US)