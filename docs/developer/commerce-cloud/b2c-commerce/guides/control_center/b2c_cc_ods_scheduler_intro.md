---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05075fb3d4eb621c99ed2aa4a6906a7d30161530b6640e83fff1fb12d7d26490
title: On-Demand Sandbox Operation Scheduler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_ods_scheduler_intro.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_ods_scheduler_intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cafbfabf9622e91ad142cc9888e781c47bb9b381da919c3fb49d3ab3916263c
products:
  - B2C Commerce
---
# On-Demand Sandbox Operation Scheduler

The Operation Scheduler gives you control over how many on-demand sandboxes (ODS) are active and for how long. Because ODS instances are based on usage, the scheduler helps manage consumption in the form of credits available to you. Define realm-level and instance-level stop and start schedulers.

Realm-level schedulers apply to any sandbox in a realm, provided you turn on the schedule for each sandbox. Individual sandbox schedulers control individual sandbox availability, which gives you granular control over resource management beyond the existing realm-level scheduling.

Review the differences of each ODS scheduler type.

| Feature  | Realm Scheduler                                                                                                              | Individual Sandbox Scheduler                                                                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Scope    | Applies to all on-demand sandboxes in a realm where the schedule is active.                                                  | Applies only to a single, specific on-demand sandbox instance.                                                                                                     |
| Control  | Sets a global start and stop schedule across a group of sandboxes.                                                           | Sets specific time, day, and operation settings for one instance.                                                                                                  |
| Override | Superseded by any individual sandbox schedule.                                                                               | Any individual sandbox level overrides the corresponding realm scheduler settings for that specific sandbox.                                                       |
| Use      | Ideal for setting a company-wide or department-wide standard schedule. For example, stop all instances after business hours. | Ideal for creating exceptions to the realm schedule for teams in different time zones or for mission-critical sandboxes that require specific operational windows. |
