---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68df59b8a11a2902b446ac01209e983c4d9e051352bcce8e2d735be853599b8
title: Set Up Command Center for Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebfa104b6ddea9dd8cb415b60250408bb8f965da6d9e242769097920d703084d
description: Use Command Center for Service to monitor service rep workloads and the status of work items that are routed by Omni-Channel. Service reps can raise flags on work items when they require assistance from a supervisor. Supervisors can monitor Salesforce Voice transcripts and chat messages between service reps and customers, and send helpful messages that only the service rep sees. Supervisors can also respond to incoming support requests by changing queues as needed and can update service rep skills quickly.
products:
  - Service Cloud
release: "264"
---
# Set Up Command Center for Service

Use Command Center for Service to monitor service rep workloads and the status of work items that are routed by Omni-Channel. Service reps can raise flags on work items when they require assistance from a supervisor. Supervisors can monitor Salesforce Voice transcripts and chat messages between service reps and customers, and send helpful messages that only the service rep sees. Supervisors can also respond to incoming support requests by changing queues as needed and can update service rep skills quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Standard Omni-Channel is retired with the Summer ’26 release. To make sure that your users maintain their routing workflows and gain access to the latest features, Salesforce automatically upgrades your org to Enhanced Omni-Channel during the Summer '26 release rollout. Enhanced Omni-Channel provides the latest capabilities for service reps and supervisors. See upgrade [Standard Omni-Channel to Enhanced](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&language=en_US&type=5).

See real-time information about your Omni-Channel service reps, queues, and work in the Command Center for Service panel, including waiting times, open work, and more. Command Center for Service updates continuously to reflect the most up-to-date data, so that you always know how your service reps are doing.

Keep an eye on Omni-Channel activity with intuitive tab views that show you the big picture of how your service reps are doing. Take advantage of filtering and sorting to help you find what you need. Sort by the flag raise column to see which service reps need assistance that you can provide through whisper messages that the service rep sees but not the customer.

Drill down in the tabs to see detailed information about what service reps are working on and backlogged work items.

Command Center for Service is supported for:

- Queue-based routing for Omni-Channel
- Skills-based routing for Omni-Channel
- External routing for Omni-Channel

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Command Center for Service isn't supported when opened from Setup. To see real-time data, open it from an app that includes the Command Center for Service tab.

- **[Enable Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_monitor_agents.htm&release=264.0.0&type=5)**  
    Train and monitor service reps with Command Center for Service. View your service reps’ voice transcripts and chats as they help customers. Send private messages to service reps as needed during chats. You can view chats that are routed by Omni-Channel in Command Center for Service.
- **[Enable Supervisors to Change Service Rep Queues and Skills](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_change_queues_skills.htm&release=264.0.0&type=5)**  
    Let supervisors change service reps’ queues and skills to provide faster and better service to your customers.
- **[Show the Default Actions on Command Center for Service Tabs](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&release=264.0.0&type=5)**  
    To enable supervisors to take action from Command Center for Service, set up the default actions. For example, enable the Change Queues and Change Skills action buttons on the Agents tab so supervisors can change the queues and skills assigned to service reps right from where they work.
- **[Setting Up Custom Actions on Command Center for Service Tabs](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_custom_actions.htm&release=264.0.0&type=5)**  
    Improve supervisor productivity and contact center efficiency by adding custom actions to Command Center for Service. For example, add actions that let supervisors send emails or Slack messages to support reps, reassign work in a queue, or assign a support rep to a different shift. Supervisors invoke these actions on the selected support reps, queues, or work items in an Command Center for Service tab.
- **[Change What Supervisors See in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&release=264.0.0&type=5)**  
    Use a supervisor configuration to set which Command Center for Service tabs are visible, their order, and add custom tabs. You can specify which service reps, queues, skills, and actions a group of supervisors can see. To give your reps more privacy, hide the service rep timeline from these supervisors. You can set up a separate supervisor configuration for each group of supervisors.
- **[Create Custom Tabs for Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_create_custom_tabs.htm&release=264.0.0&type=5)**  
    Take advantage of the power of Command Center for Service by creating bespoke tabs for supervisors. Embed your own apps, components, or metrics on an Command Center for Service tab and share your page on the App Exchange, or use the custom tab for your own needs.
- **[Show All Offline Service Reps in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_offline_agents_in_supervisor.htm&release=264.0.0&type=5)**  
    Supervisors can monitor service reps and their work in the Agents tab of Command Center for Service. By default, supervisors can view all online service reps. Supervisors can also view offline service reps, if the supervisors have read access on the Service Resource object.
- **[Add Command Center for Service to an App](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_omni_supervisor_to_service_console.htm&release=264.0.0&type=5)**  
    To give supervisors easy access to Command Center for Service, add it where they work—in a Lightning app.