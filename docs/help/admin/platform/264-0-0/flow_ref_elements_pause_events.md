---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e1a738001470256bea1e5331337fa8fe1d98893fc30af77403d58b977695159
title: Flow Resume Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_pause_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_pause_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 305f99cf53a74f99c6c848c540ae1572dd8aba9a32e1b0c9fe8a6e167360514b
description: Define the event to wait for if the wait conditions are met. When an event occurs, the flow resumes and takes the path associated with this wait configuration.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Resume Events

Define the event to wait for if the wait conditions are met. When an event occurs, the flow resumes and takes the path associated with this wait configuration.

- **[Specific Time Resume Event](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_pause_events_time.htm&release=264.0.0&type=5)**  
    Resume the paused flow when a specific time occurs.
- **[Platform Event Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_pause_events_platform.htm&release=264.0.0&type=5)**  
    Resume the flow interview when it receives a platform event message.

#### See Also

- [Wait for Conditions Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_conditions.htm&release=264.0.0&type=5 "Resume a flow interview after specific conditions are met. Each wait configuration that you define in a flow has optional wait conditions. At run time, these conditions determine whether the flow waits for the associated resume event.")
- [Wait for Amount of Time Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&release=264.0.0&type=5 "Resume a flow interview after a specific amount of time.")
- [Wait Until Date Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_date.htm&release=264.0.0&type=5 "Resume a flow at a specific date and time.")