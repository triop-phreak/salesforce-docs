---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8ec1be98139f729ea9961695215cab284ae1f51eec8cdea8010d4a3dda20192
title: Set Conditions and Reentry Criteria for Event-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_marketing_cloud_additional_conditions_re_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_additional_conditions_re_entry.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c84ff3f9fcc3b857363696e3b118e230e648b9a0ea504e914fa5c6a1e0b8c1
description: For event-triggered flows, you can now specify additional trigger conditions with fields from the specified primary data model object. You can also now set reentry criteria, so you can specify whether an individual can rejoin the flow.
products:
  - Cross Cloud
release: "262"
---
# Set Conditions and Reentry Criteria for Event-Triggered Flows

For event-triggered flows, you can now specify additional trigger conditions with fields from the specified primary data model object. You can also now set reentry criteria, so you can specify whether an individual can rejoin the flow.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions.

**How:** To set additional trigger conditions, edit the Start element. Go to the Additional Criteria section and click **Add Condition**. To qualify for the event, records must meet the additional requirements you specify. The record can meet the criteria you set at any point in time. We check records whenever the record is created or updated.

In the Can Rejoin Flow? section, you can decide whether an individual can rejoin the flow if they happen to trigger the event again. You can set trigger constraints so an individual re-enters the flow whenever they trigger it again, they can reenter the flow if they’ve already completed a flow run, or if they can trigger the flow only once.

![Additional criteria options for an event-triggered flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_marketing_cloud_additional_conditions_re_entry.png)