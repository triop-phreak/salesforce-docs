---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aef8a0b70d8f5f1e8f5c1e52d26827eae44f61d6061eacf1b1b42eb6ca3811a
title: Changed Apex Class in Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_abort_job_chain.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_abort_job_chain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0307057158a88664ed54069482d6ae64711b71d790006241fc6b6eeacf1b001a
description: Do more with changed Trade Promotion Management Apex class.
products:
  - Cross Cloud
release: "264"
---
# Changed Apex Class in Trade Promotion Management

Do more with changed Trade Promotion Management Apex class.

## Abort Runaway Job Chains Without Filing a Support Case

As an administrator or integration developer, you can abort a running job chain directly from Apex. Job chains process largely in sequence. An accidental surge of scheduled jobs accumulates before the business-critical jobs and drives up processing latencies. This means the queue can take more than a day to complete, delaying the business-critical jobs.

The off-platform service validates that a job belongs to your org before deleting it. As a result, you can only abort jobs that belong to your own org. Aborting stops processing immediately, but it doesn't update the Batch Run Status for the terminated run. Scheduling a new job starts a fresh job chain that runs normally.

Call the OffPlatformCallout global entry point from Apex. First, request the running JobChainWorker's Kubernetes job ID for the sales org using the JOBCHAINWORKER\_ABORT\_GET\_JOB\_ID resource. Then pass that job ID to the JOBCHAINWORKER\_ABORT\_DELETE\_JOB resource to abort the job. Both resources are routed through Off\_Platform\_Endpoint\_Map\_\_mdt records that are available with the managed package, thereby eliminating the need of setup to start using them.

## Choose KPI Precision for Custom Profit and Loss Exports

Use the optional `rounding` parameter with `exportKPIs` to control numeric precision in custom exports from Promotion, Customer Business Plan, and the Trade Planning Account Plan View. Choose `ui` to apply configured display precision, or `none` to skip export-time UI rounding and return calculated values to at most six decimal places. When omitted, the parameter defaults to `ui`.

#### See Also

- [Consumer Goods Cloud Developer Guide: _Abort a Job Chain_](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/cgtpm_abort_job_chain.htm)