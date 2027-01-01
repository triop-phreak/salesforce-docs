---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5115e434447dd4a90374404957d7efb744689714b5ab3e1396bc8f1b66fdba87
title: Add Exit Rules That Use Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_marketing_cloud_exit_rules_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_exit_rules_events.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f56fad8240722f0954f907a7c0c7d1182094da40552d4f8e933c0d3443d019d
description: For flows that support exit rules, like segment-triggered, event-triggered, and on-demand flows, you can now use events to exit an individual from a flow. For example, if a customer is in an event-triggered flow for cart abandonment, use a purchase event as an exit rule so that the customer doesn’t get irrelevant messages.
products:
  - Cross Cloud
release: "262"
---
# Add Exit Rules That Use Events

For flows that support exit rules, like segment-triggered, event-triggered, and on-demand flows, you can now use events to exit an individual from a flow. For example, if a customer is in an event-triggered flow for cart abandonment, use a purchase event as an exit rule so that the customer doesn’t get irrelevant messages.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions.

**How:** On the Flow Builder canvas, in the Start node, click **Edit** next to the count of exit rules. In the Exit Rules panel, click **Add Event** to add an event that removes an individual from the flow. You can select any event in your event library.

![Exit rule options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_marketing_cloud_exit_rules_events_api_calls.png)

The flow evaluates exit rules each time a user starts a flow, resumes a flow after a pause, or invokes an action.