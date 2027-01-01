---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf9821156fa69a98fac24509ac095f223a1e1875e1ac92d2c6f9cfdbe5257c3
title: Schedule Orchestration Steps with Negative Delays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_negative_delays.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_negative_delays.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30187c4877baf1e59aa6d113ba8c6063bffd6d091a7b40b25c5410e373c8f562
description: Initiate proactive actions based on custom context dates, such as sending reminders or initiating checks before an invoice due date. By using negative delay values you can schedule future-dated orchestration steps to occur before a specific event.
products:
  - Cross Cloud
release: "262"
---
# Schedule Orchestration Steps with Negative Delays

Initiate proactive actions based on custom context dates, such as sending reminders or initiating checks before an invoice due date. By using negative delay values you can schedule future-dated orchestration steps to occur before a specific event.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** Enter a negative value in the Delay field when using a custom context date in fulfillment step definitions.

#### See Also

- [_Salesforce Help_: Configure Steps for Future Execution](https://help.salesforce.com/s/articleView?id=ind.dro_configure_steps_for_future_execution.htm&language=en_US)