---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc9c298a0cafac11f419dfc03de8f2f3b51166567847a53d211a673a72458d3
title: Which Type of Platform Events Do Allocations Apply to?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-limits-which-events.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-which-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e490f778aab551a1adfc286f80c5430eb349af64c57e11fcd22b82faf8efe3b7
products:
  - Salesforce Platform
---

# Which Type of Platform Events Do Allocations Apply to?

Platform events can be custom events, which are platform events that you define, or standard events, which are the events that Salesforce defines, including Real-Time Event Monitoring events.

|Event Type|Counts towards event publishing allocation|Counts towards event delivery allocation and entitlement via add-on|
|----------|------------------------------------------|-------------------------------------------------------------------|
|Custom events that you define|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Standard events. See [Standard Platform Event Object List](https://developer.salesforce.com/docs/platform/platform-events/guide/objects/platform-events-objects-list.md).|![No](https://developer.salesforce.com/media/platform-events/crossmark_16x16.png)|Check the "Event Delivery Allocation Enforced" section in each event reference documentation in [Standard Platform Event Object List](https://developer.salesforce.com/docs/platform/platform-events/guide/objects/platform-events-objects-list.md).|
|Real-Time Event Monitoring events. See [Real-Time Event Monitoring Objects](https://developer.salesforce.com/docs/platform/platform-events/guide/objects/platform-events-objects-monitoring.md).|![No](https://developer.salesforce.com/media/platform-events/crossmark_16x16.png)|![No](https://developer.salesforce.com/media/platform-events/crossmark_16x16.png)|

When allocations aren’t enforced, system protection limits apply.

