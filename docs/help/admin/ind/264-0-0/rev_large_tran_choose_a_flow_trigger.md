---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cf49f278a1d6e96ecbe6fb8bdd9b8291c7b8d600fa336e9f26d2990ea99094b
title: Choose a Flow Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_choose_a_flow_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_choose_a_flow_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 472c820c1fddc88f30c2ef5e905479cb0ec2db5091b9eddfb8e7c4837bb5a855
description: The Sync Quote to Opportunity Flow controls how often sync runs. Pick a trigger that keeps opportunity data current without adding sync overhead to every quote save.
products:
  - Revenue Cloud
release: "264"
---
# Choose a Flow Trigger

The Sync Quote to Opportunity Flow controls how often sync runs. Pick a trigger that keeps opportunity data current without adding sync overhead to every quote save.

  
| Trigger Pattern | When to Use | Trade-off |
| --- | --- | --- |
| Terminal status change | Sync when a rep moves a quote to a status such as Approved or Ordered. | Keeps data fresh at business milestones. No overhead on drafts. |
| Scheduled batch overnight | Pick up quotes where Syncing is True and Last Modified Date is later than the last sync. | Recommended when reps work primarily during business hours. |
| On every quote save | Sync each time a quote saves. | Simple, but sync briefly locks both the quote and the opportunity. Rep may be prompted to wait if opportunity sync hasn't completed. |