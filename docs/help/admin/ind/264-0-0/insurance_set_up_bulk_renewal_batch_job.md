---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e102833faa8ebdb123de3eca926bb49fced555db91e76dbb8b8d5e22b79b098
title: Set Up Bulk Renewal by Using Industries Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dcd6926eaadd9d806fa3f15781b282ff79f186438906f145aa13e1280a80cd8
description: Set up a batch job that uses specific query criteria to identify eligible policies for renewal and to trigger the renewal process through a custom flow. The batch job definition must include a flow that runs for each policy record returned by the query. Call the renewInsurancePolicies invocable action within this flow to queue each policy for renewal. The renewInsurancePolicies invocable action is available out of the box, but you must manually create and configure the flow to use it. Schedule the batch job by using a schedule-triggered flow to run the renewal process at a specified time.
products:
  - Insurance
release: "264"
---
# Set Up Bulk Renewal by Using Industries Batch Job

Set up a batch job that uses specific query criteria to identify eligible policies for renewal and to trigger the renewal process through a custom flow. The batch job definition must include a flow that runs for each policy record returned by the query. Call the renewInsurancePolicies invocable action within this flow to queue each policy for renewal. The renewInsurancePolicies invocable action is available out of the box, but you must manually create and configure the flow to use it. Schedule the batch job by using a schedule-triggered flow to run the renewal process at a specified time.

- **[Create an Auto-Launched Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_auto_launched_flow.htm&release=264.0.0&type=5)**  
    Build a flow that receives input from the batch job and calls the renewInsurancePolicies invocation action for each policy record.
- **[Create a Batch Job Definition](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job_definition.htm&release=264.0.0&type=5)**  
    Define a batch job that selects eligible insurance policies based on filter criteria and invokes a flow to process policies in bulk.

#### See Also

- [Renew Insurance Policies Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_renew_insurance_policies.htm)