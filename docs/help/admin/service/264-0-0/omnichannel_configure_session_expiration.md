---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e91850ee63274b4bc83446895056e1fcc64932e2fe7ad757174a05c10905a369
title: Configure the Expiration for Omni-Channel Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_configure_session_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_session_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 814756663dc28ca8ba0979a0612e24c4855db259859a09b839c8a3d58b6e868e
description: To limit exposure to your network when an Omni-Channel user leaves their computer unattended, set up session security. By default, a service rep isn’t automatically logged out of Omni-Channel if their Salesforce session times out. If the service rep remains idle on the same Omni-Channel page during the timeout, they also appear online in Omni-Channel and can miss work routed to them. The Omni-Channel session doesn’t end until the service rep is redirected to the login page.
products:
  - Service Cloud
release: "264"
---
# Configure the Expiration for Omni-Channel Sessions

To limit exposure to your network when an Omni-Channel user leaves their computer unattended, set up session security. By default, a service rep isn’t automatically logged out of Omni-Channel if their Salesforce session times out. If the service rep remains idle on the same Omni-Channel page during the timeout, they also appear online in Omni-Channel and can miss work routed to them. The Omni-Channel session doesn’t end until the service rep is redirected to the login page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To redirect service reps to the login page and guarantee that Omni-Channel sessions terminate concurrently with their corresponding Salesforce sessions, select **Force logout on session timeout** in the Salesforce session security settings. If you don’t enable this option, when a service rep logs back in to Salesforce, they also are logged in to Omni-Channel, regardless of the **Don’t automatically log agents in to Omni-Channel on a new window or tab Omni-Channel** setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note When a rep manually logs out of Salesforce but remains online in the Omni-Channel, their assigned items aren't immediately rerouted to the other available reps because the routing session remains active for two minutes. The items are rerouted to the other available reps after this two-minute timeout expires.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US)
- [Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US)