---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13deed484a7733e12fd3a80c2263f22e2ddc565355198738557360b72d458f11
title: Custom Settings for Integration Retry and System Interface Online Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_custom_settings_for_integration_retry_and_system_interface_onlinemode_237156.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_settings_for_integration_retry_and_system_interface_onlinemode_237156.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e273e58c9b660b78f234bae10e076a859418ff8033a2f4b6f9a0d9063e074769
description: Order Management allows you to change the default settings for the job that retries callouts, or takes them online when you set their system interface online. The same job does both things, so changing the setting affects them both.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Custom Settings for Integration Retry and System Interface Online Mode

Order Management allows you to change the default settings for the job that retries callouts, or takes them online when you set their system interface online. The same job does both things, so changing the setting affects them both.

The Integration Retry Job does the following things:

- Retries any orchestration items that have both failed and are associated with a retry policy.
- Moves callouts that are in the **On Hold** state to **Ready**, if their associated system interface status is **Online**.

You can edit these custom settings from the XOM Custom Settings window. If they don't appear there, then you must add them yourself before you can edit them.

- Find the XOM Custom Settings window: [View the Order Management Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_the_order_management_custom_settings_239148.htm&release=264.0.0&type=5 "Order Management has many custom settings that enhance the way it operates and performs. To see the list of custom settings, follow the instructions on this page.")
- Add Custom Settings (if they don't already appear in the list): [Add a Custom Setting to Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_custom_setting_to_order_management_242191.htm&release=264.0.0&type=5 "Sometimes the XOM Custom Setting that you expect to see isn't in the list of Order Management custom settings. In that case, you can add a new custom setting.")

The following custom settings control the Integration Retry job:

- OrchestrationRetryJobIntervalMins: How often, in minutes, the job runs. The minimum, and the default, is one minute.
- OrchestrationRetryJobScope: The number of orchestration items that are retried in one run of the job (the default is 100). A run is broken up into batch sizes, as determined by the OrchestrationRetryJobBatchSize setting.
- OrchestrationRetryJobBatchSize: The number of orchestration items per batch during a run of the Integration Retry job (the default is 50). For example, if the OrchestrationRetryJobScope is 100, and the OrchestrationRetryJobBatchSize is 50, then each run has two batches.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

These settings affect database CPU demands. If you increase the settings beyond their defaults, make sure that you're aware of how the CPU is responding.