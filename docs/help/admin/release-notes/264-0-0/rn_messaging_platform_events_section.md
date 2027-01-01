---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d40f571d9aaa8daac239c28de6456cae0603350665ec7e5536450ba9ad824856
title: Platform Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_messaging_platform_events_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_platform_events_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06a6bda5743b320ba2d92eb05a07813f535bef2e1501e972cbf960bb628bb440
description: Changes to Platform Events
products:
  - Cross Cloud
release: "264"
---
# Platform Events

Changes to Platform Events

- **[Event Studio Now Shows More Configuration Details and Recommendations](https://help.salesforce.com/s/articleView?id=release-notes.rn_event_studio_now_shows_more_configuration_details_and_recommendations.htm&release=264.0.0&type=5)**  
    Event Studio now surfaces more information and recommendations, including an editable Platform Events Subscriber Config (labeled as Apex Trigger Details). Previously, you could only access the Platform Events Subscriber Config through the Metadata or Tooling API.
- **[Standard Volume Platform Events End of Life](https://help.salesforce.com/s/articleView?id=release-notes.rn_standard_volume_platform_events_end_of_life.htm&release=264.0.0&type=5)**  
    Standard volume platform events will be retired on December 15, 2026. Easily migrate your standard volume platform events to high volume platform events with the click of a button to prepare for this change.
- **[Roll Back Platform Event Trigger Transactions on Unhandled Exceptions](https://help.salesforce.com/s/articleView?id=release-notes.rn_roll_back_platform_event_trigger_transactions_on_unhandled_exceptions.htm&release=264.0.0&type=5)**  
    This update rolls back the transaction of a platform event Apex trigger when it throws an unhandled exception, so that partially written records are no longer committed.