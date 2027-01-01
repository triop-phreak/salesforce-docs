---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9839378baf5f9ee7b88731e949712f69058645956a8d72cb51afc3d189636817
title: Set Up Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_presence_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4331a8f99ee71e5866c653e682e9a1f016885b76008147ebae2117ac540cfbc
description: Set up Omni-Channel to route any type of incoming work item to the most qualified, available support reps in your call center. Omni-Channel integrates seamlessly into both console and standard apps.
products:
  - Service Cloud
release: "264"
---
# Set Up Omni-Channel

Set up Omni-Channel to route any type of incoming work item to the most qualified, available support reps in your call center. Omni-Channel integrates seamlessly into both console and standard apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Omni-Channel is available in both legacy Salesforce Classic and Lightning Experience. However, Omni-Channel in Lightning Experience has more functionality, including Enhanced Omni-Channel; a better UI experience; and is where further Omni-Channel development takes place.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Standard Omni-Channel is retired with the Summer ’26 release. To make sure that your users maintain their routing workflows and gain access to the latest features, Salesforce automatically upgrades your org to Enhanced Omni-Channel during the Summer '26 release rollout. Enhanced Omni-Channel provides the latest capabilities for service reps and supervisors. See upgrade [Standard Omni-Channel to Enhanced](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&language=en_US&type=5).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Omni-Channel is available with the Service Cloud product license or any of these add-on licenses: Digital Engagement, Enhanced Chat, Salesforce Voice with Amazon Connect or Partner Telephony, or Workforce Management.

1. **[Comparison of Standard and Enhanced Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_std_vs_enhanced.htm&release=264.0.0&type=5)**  
    Review the differences between Standard Omni-Channel and Enhanced Omni-Channel. Enhanced Omni-Channel is the recommended version.
2. **[Guided Setup Flow for Routing Cases with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.console_lex_service_setup_omnichannel.htm&release=264.0.0&type=5)**  
    Get ready to route cases with Omni-Channel in Lightning Experience with a quick guided setup flow. Create a queue and routing configuration, select your support service reps, and add the Omni-Channel component to your default Lightning Service Console app.
3. **[Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&release=264.0.0&type=5)**  
    Enable Omni-Channel to let service reps manage their work in different service channels from the same app. Then turn on Omni-Channel features based on your business needs.
4. **[Configure the Expiration for Omni-Channel Sessions](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_session_expiration.htm&release=264.0.0&type=5)**  
    To limit exposure to your network when an Omni-Channel user leaves their computer unattended, set up session security. By default, a service rep isn’t automatically logged out of Omni-Channel if their Salesforce session times out. If the service rep remains idle on the same Omni-Channel page during the timeout, they also appear online in Omni-Channel and can miss work routed to them. The Omni-Channel session doesn’t end until the service rep is redirected to the login page.
5. **[Create Service Channels](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&release=264.0.0&type=5)**  
    Service channels let you turn nearly any Salesforce object―such as a case, lead, SOS session, or even a custom object―into a work record. Omni-Channel then plucks these work items from their queues―like flowers from the garden of service rep productivity―and routes them to your service reps in real time.
6. **[Add the Omni-Channel Component to an App](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_to_service_console.htm&release=264.0.0&type=5)**  
    To give service reps easy access to Omni-Channel, add it where they work—in a Lightning app.
7. **[Go Mobile with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_go_mobile.htm&release=264.0.0&type=5)**  
    Omni-Channel users can complete work from their mobile device. With Omni Mobile, a mobile version of Omni-Channel, a service rep can set their status and handle work requests from all enhanced channels, with the exception of Voice. They also receive notifications on their mobile device about new work, updates to work, and changes to their status. Omni Mobile is part of the Salesforce mobile app, which can be installed on mobile devices.
8. **[Set Up Supervisors](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_supervisors.htm&release=264.0.0&type=5)**  
    Set up supervisors to manage service channels and reps. Using Command Center for Service, they can monitor and manage in-progress work, the work backlog, reps, queues, and AI agents in real-time. Supervisors can also review detailed reports to gain insights into key performance indicators and identify areas for process improvement.
9. **[Set Up Service Reps](https://help.salesforce.com/s/articleView?id=service.voice_set_up_agents.htm&release=264.0.0&type=5)**  
    In Omni-Channel, set up service reps to complete work requests. After service reps are set up, they can manage their work from the Omni-Channel component in a Lightning app. Supervisors can view service reps in Command Center for Service.
10. **[Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&release=264.0.0&type=5)**  
    Prioritize, distribute, and assign records to teams who share workloads. Access queues from list views. Queue members can jump in to take ownership of any record in a queue. They’re available for cases, contact requests, leads, orders, custom objects, service contracts, and knowledge article versions.
11. **[Access Omni-Channel Setup Home](https://help.salesforce.com/s/articleView?id=service.omnichannel_setup_home.htm&release=264.0.0&type=5)**  
    Set up Omni-Channel to route incoming work items from different service channels to qualified, available support reps in your contact center. To learn more about what Omni-Channel components to set up and get a list of setup tasks, go to the new Omni-Channel setup home. The setup home also provides warnings when items aren’t correctly configured. You can also view details about and click a link to access every service channel instance defined for your company.