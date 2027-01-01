---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2ac804fe416edddde9503aeb1ddee2c75f077e9aa6cae60d5dbf50d3086cba
title: Set Up Experience Cloud Site and Configure Routing and Queues for Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f355d6758fbf44d53a4cab1dd2663926f8e7a9739ae5d18318145410c1dac3b5
description: Connect customers with your service reps for banking service support. Configure presence statuses, queues, and Omni-Channel flows to route incoming chats, and deploy Enhanced Chat on an Experience Cloud site to embed the messaging experience.
products:
  - Financial Services
release: "264"
---
# Set Up Experience Cloud Site and Configure Routing and Queues for Messaging Sessions

Connect customers with your service reps for banking service support. Configure presence statuses, queues, and Omni-Channel flows to route incoming chats, and deploy Enhanced Chat on an Experience Cloud site to embed the messaging experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

**Prerequisites**

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US)
- [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US)
- [Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&language=en_US)
- [Prepare Your Org for Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_prepare.htm&release=264.0.0&type=5 "Before you get started with Banking Service Assistant, provision the required add-on licenses, turn on the dependent features, and configure field-level security for the Case object to support banking requests.")
- [Create an Agent from a Banking Service Assistant Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_create_agent.htm&release=264.0.0&type=5 "Use the Banking Service Assistant template to build an agent that guides your service representatives, and configure Unified Catalog and flow routing settings.")
- [Configure Agent User Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_agent_permissions.htm&release=264.0.0&type=5 "Give your Agent user and end customer the access they need to handle banking service requests by assigning the required permission sets, object permissions, and system permissions.")

1. [Create presence statuses](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_status.htm&language=en_US) so that service reps can show when they're available. Create an Online and a Busy status for the Messaging service channel.
2. Give your service reps access to the presence statuses. See [Set Access to Presence Statuses](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_access_presence_statuses.htm&language=en_US).
3. [Create Routing Configurations for the queues.](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US)
4. [Create a queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US) for incoming chats.
    
    Select the routing configuration that you created, add Messaging Session as the supported object, and add your service reps as members.
5. [Create an Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&language=en_US) that links each chat to the customer's contact record and sends the chat to your queue.
6. Save and activate the flow.
7. Create an [Enhanced Chat channel and deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US). When you create an Enhanced Chat messaging channel, a new embedded service deployment gets created automatically.
8. Set up Cross-Origin Resource Sharing (CORS) and Trusted URLs:
    1. From Setup, go to **Digital Experiences** and click on **Settings**.
    2. Copy your domain name.
    3. From Setup, go to **Embedded Service Deployment** and click the Enhanced Chat created.
    4. Go to **Code Snippet** and retrieve details of the **Service Cloud Real Time (SCRT)** URL.
    5. Add the domain name, its preview domain, and your deployment's SCRT URL to [Cross-Origin Resource Sharing (CORS)](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&language=en_US).
    6. From Setup, find _Trusted URLs_ and select **Trusted URLs**.
    7. Add the SCRT URL to Trusted URLs.
9. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) by using the Financial Services template.
10. [Configure an Enhanced Web Chat Deployment in an Experience Builder site](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&language=en_US).
11. Set [your Experience Cloud site's security level](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&language=en_US) to Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts and Allow Inline Scripts and Script Access to Any Third-party Host.
12. Publish the site.
13. [Add Messaging to your Service Console app](https://help.salesforce.com/s/articleView?id=service.livemessage_create_console_app.htm&language=en_US) so that service reps can accept chats and talk with customers.

#### See Also

- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US)
- [Advanced Routing with Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&language=en_US)