---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 692447d0b2ae4cb8a897bcde48cfef3854809ae2b989c2e7a585c18928a45c54
title: Can I Schedule Multiple Batch Jobs Using a Single Scheduled Flow?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_multiple_batch_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_multiple_batch_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be73de292bca54b72704b3fc8f5d503742565b3b4f9b7d14e001730295a052f
description: Yes, you can create a single flow and associate multiple batch jobs with it. Each batch job can run independently or based on the results of a previous batch job in the same flow. A flow can't run multiple batch jobs simultaneously. Use the Wait element in the flow to run one batch job at a time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Can I Schedule Multiple Batch Jobs Using a Single Scheduled Flow?

Yes, you can create a single flow and associate multiple batch jobs with it. Each batch job can run independently or based on the results of a previous batch job in the same flow. A flow can't run multiple batch jobs simultaneously. Use the Wait element in the flow to run one batch job at a time.

Pause a flow until all the records in a batch job are processed by using a Platform event named Batch Job Status Changed Event.