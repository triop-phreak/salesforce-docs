---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34e775ffe3487d21e0a59bcd9a4b733b56958fffd3fc5852456c4256b973906c
title: Have a Flow Wait Before Completing an Action Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_wait_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1933d1bf383722bc2c43b726c1fab23403d0181f358409a09974c295c05bec
description: Learn four ways you can configure a flow to pause and resume based on specific events or timing.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Have a Flow Wait Before Completing an Action Examples

Learn four ways you can configure a flow to pause and resume based on specific events or timing.

- **[Wait Until a Single Event Occurs Example](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples_simple.htm&release=264.0.0&type=5)**  
    Create a flow that sends an email after waiting for a specific event to occur, such as waiting one day after a contract is activated before sending a feedback request.
- **[Send Reminders After Waiting for One of Several Possible Events Example](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples_parallel.htm&release=264.0.0&type=5)**  
    Create a flow that sends reminders before an account renews or a contract ends.
- **[Send Reminders After Waiting for an Event Example](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples_looping.htm&release=264.0.0&type=5)**  
    Create a flow that sends multiple reminders after waiting for several time-based events, such as two weeks and one week before a contract ends.
- **[Create Tasks After Waiting for a Platform Event Example](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples_platformevent.htm&release=264.0.0&type=5)**  
    Create a flow that automates your supply ordering by pausing your flow until a platform event confirms shipment, then create a follow-up installation task for the next day.

#### See Also

- [Wait for Conditions Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_conditions.htm&release=264.0.0&type=5 "Resume a flow interview after specific conditions are met. Each wait configuration that you define in a flow has optional wait conditions. At run time, these conditions determine whether the flow waits for the associated resume event.")
- [Wait for Amount of Time Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&release=264.0.0&type=5 "Resume a flow interview after a specific amount of time.")
- [Wait Until Date Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_date.htm&release=264.0.0&type=5 "Resume a flow at a specific date and time.")