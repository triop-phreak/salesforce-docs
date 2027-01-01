---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc1da9664c60716b3aa8d4e5efede44bbf4179b843c958a76626a5cef68898ca
title: Create a Batch Job Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal_batch_job_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 075ba6c2228c895de0d77b8e2433ad332c7ecd9e6f80d67751e7f5fb967ee330
description: Define a batch job that selects eligible insurance policies based on filter criteria and invokes a flow to process policies in bulk.
products:
  - Insurance
release: "264"
---
# Create a Batch Job Definition

Define a batch job that selects eligible insurance policies based on filter criteria and invokes a flow to process policies in bulk.

1. In Setup, find and select **Batch Management**.
2. Click **New**.
3. Provide these details.
    1. Specify a name of the batch job.
    2. Select **Flow** as the process type.
    3. In Execution Process, select the auto-launched flow that you created for policy renewal.
    4. Enter the batch size, up to 2,000 records.
    5. Enter the retry count.
        
        Set the retry count with caution. If the renewInsurancePolicies invocable action runs successfully but the flow fails later, the policy is still renewed because it's already enqueued. Retrying can result in duplicate renewals.
    6. In Retry Interval, enter the time (in milliseconds) to wait before running the failed batch job again.
4. Click **Next**.
5. In Flow Input Variable, specify the text variable to accept the Policy ID.
6. Select **Insurance Policy** as the object.
7. Set the filter conditions to return unique and valid policy records for renewal.
8. Save your changes, and activate the batch job.

#### See Also

- [Create a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&type=5&language=en_US)