---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 110926a842afd1b32c3761f111f213b77e2e49fc3935dc70cf197658b7e64011
title: Set Up Emergency Callout Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_emergency_callout_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_emergency_callout_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db075f2d5b29efddc93eb3facf03598433829acb34973adb0a7004e6ec6585f8
description: Mobilize your service resources by sending emergency callouts as push notifications to the Salesforce Field Service mobile app. Service resources can quickly accept or decline assignments directly from their device.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Emergency Callout Notifications

Mobilize your service resources by sending emergency callouts as push notifications to the Salesforce Field Service mobile app. Service resources can quickly accept or decline assignments directly from their device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

When a dispatcher initiates a callout, each service resource on the roster receives a push notification. The notification shows the work order, start time, service address, asset type, work order type, and dispatcher comments. Service resources can accept or decline the callout, and their responses appear on the dispatcher's callout roster. Notifications that go unanswered within the configured time frame expire automatically.

- **[Create the Emergency Callout Custom Notification Type](https://help.salesforce.com/s/articleView?id=ind.energy_create_the_emergency_callout_custom_notification_type.htm&release=264.0.0&type=5)**  
    Help dispatchers send mobile alerts by creating the custom notification type used for emergency callouts. The Send Emergency Callout Notifications flow looks up this notification type by its exact API name.
- **[Bind the Custom Notification Type to the Mobile App](https://help.salesforce.com/s/articleView?id=ind.energy_bind_the_custom_notification_type_to_the_mobile_app.htm&release=264.0.0&type=5)**  
    Ensure that emergency push notifications reach your service resources by connecting your new custom notification type to the Salesforce Field Service mobile app.
- **[Activate the Notification Flows](https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_notification_flows.htm&release=264.0.0&type=5)**  
    Ensure that subflow references resolve correctly by turning on the emergency callout flows in a specific sequence.
- **[Add the Callout Flows to the Callout Workflow Component](https://help.salesforce.com/s/articleView?id=ind.energy_add_the_callout_flows_to_the_callout_workflow_component.htm&release=264.0.0&type=5)**  
    Help dispatchers launch emergency callouts by adding your active flow to the page layout.
- **[Update Org-Wide Sharing Settings for Emergency Management](https://help.salesforce.com/s/articleView?id=ind.energy_update_org_wide_sharing_settings_for_emergency_management.htm&release=264.0.0&type=5)**  
    Ensure that dispatchers and service resources have the access they need to run callouts by setting the org-wide defaults for Emergency Management objects. Because multiple users update resource callout records during an event, those records require broader access.