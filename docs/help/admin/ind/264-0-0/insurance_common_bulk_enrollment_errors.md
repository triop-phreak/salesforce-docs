---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e402b49ca3e62505b9fb55427a09045b0589f8efd8726cc7d3859f31f22c76
title: Bulk Enrollment Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_common_bulk_enrollment_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_common_bulk_enrollment_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bcbee93d29053a694313d537419caaa2c7dd4456df34fa9af38dcb452ec5003
description: The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.
products:
  - Insurance
release: "264"
---
# Bulk Enrollment Errors

The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.

## Common Bulk Enrollment Errors

The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.

| Batch Job Status | Where the Error Happened |
| --- | --- |
| Completed with errors | Enrollment flow |
| Completed | Enrollment flow completed |
| Failed | Failed to schedule the job due to non-availability of jobs |

## Business-specific Enrollment Errors

During enrollment, you may encounter errors that occur when certain business logic is not met.

| Feature Name | Usage | Error Message | Batch Job Status | Note |
| --- | --- | --- | --- | --- |
| Duplicate Policy Check | If an active policy already exists for a member, avoid creating another policy for the same member within the same plan category. | We couldn’t create policy records for these members because the members are already enrolled: {member names}. | A policy already exists for the member {member name} in the category {category name} with the policy number {policy number}. | Ensure to run `InsContractServiceStd.createUpdateContract` service on existing active contracts without changing any information. |