---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b60330e157b2b630c1071107d3179c6b0f9915702c8dfa576243d041f451611e
title: Resume a Flow After a Batch Management Job Is Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_batch_management_platform_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_platform_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d79fae4249eda07b0d1b7e0bdad6859e410193d1b7cc6ef231518a37af6557
description: You can design a flow that has elements that are dependent on the results of a Batch Management job that's run in the same flow. The flow can be paused using a Wait element when the job is running and resumed after the run is complete.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Resume a Flow After a Batch Management Job Is Run

You can design a flow that has elements that are dependent on the results of a Batch Management job that's run in the same flow. The flow can be paused using a Wait element when the job is running and resumed after the run is complete.

To resume a flow after a completed Batch Management job, use the Batch Job Status Change Event. You can use the event fields to specify the conditions to resume the flow.