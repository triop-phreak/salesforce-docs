---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c974dfad019291ff9541e01bcb2369a6af919744fbe9a0ab7f27bcd0bcbb61c6
title: Get the Status of an Async Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_the_status_of_an_async_out-of-sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_the_status_of_an_async_out-of-sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e5a256a58c9a8708452cbaf10fa2fb7b386303f80263fd40011c4fae28c72f6
description: Use InsPolicyService:getOutOfSequenceEndorsementStatus to retrieve the current status of an out-of-sequence-endorsement async job.
products:
  - Insurance
release: "264"
---
# Get the Status of an Async Out-of-Sequence Endorsement

Use InsPolicyService:getOutOfSequenceEndorsementStatus to retrieve the current status of an out-of-sequence-endorsement async job.

Here are the possible status values:

 
| Async Job Status | What It Indicates |
| --- | --- |
| WaitingToProcess | The job is in the queue. |
| InProgress | The job is in progress. |
| Success | The endorsement is completed and new policy versions are created. |
| Failed | The endorsement failed. |
| Aborted | The admin stopped the job. |

The most common errors in asynchronous out-of-sequence endorsement processes occur because of issues with the Apex job. Reviewing the async job status can help you determine if the endorsement failed or the admin stopped the async job. You can then connect with the administrator to learn the details.