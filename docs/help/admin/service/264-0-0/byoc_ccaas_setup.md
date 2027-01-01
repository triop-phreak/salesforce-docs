---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d28ef64d48925eb7fcd4966db01b9f7cc4d91a251f2bf83820247fc3bffa4a74
title: Set Up Partner Contact Center Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/byoc_ccaas_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b1909885bfd71ee2b69a5c06949cc047d4ba5eda3d692feeb429397fd52a039
description: Connect your preferred contact center vendor to Salesforce with Partner Contact Center Messaging (formerly Bring Your Own Channel for CCaaS). Set up a partner contact center with integrated messaging and voice capabilities, and take advantage of unified partner-owned routing. Add a Messaging channel to an existing partner telephony contact center, or create a messaging-only partner contact center. Use your favorite features from your preferred CCaaS provider while giving service reps and supervisors a consistent experience within Salesforce.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Partner Contact Center Messaging

Connect your preferred contact center vendor to Salesforce with Partner Contact Center Messaging (formerly Bring Your Own Channel for CCaaS). Set up a partner contact center with integrated messaging and voice capabilities, and take advantage of unified partner-owned routing. Add a Messaging channel to an existing partner telephony contact center, or create a messaging-only partner contact center. Use your favorite features from your preferred CCaaS provider while giving service reps and supervisors a consistent experience within Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="byoc_ccaas_setup__d1174e2058"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="byoc_ccaas_setup__d1174e2058" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Bring Your Own Channel for CCaaS</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
            Business, Enhanced LINE, and Bring Your Own Channel for Messaging</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Bring Your Own Channel for CCaaS is now Partner Contact Center Messaging. You may see references to Bring Your Own Channel for CCaaS in Salesforce applications and documentation.

Many contact centers struggle with disconnected channels and customer data. Partner Contact Center Messaging lets you integrate a full contact center from an external provider into Salesforce, including the ability to manage Messaging and Voice together. You benefit in these ways.

- Process routing, service rep status, and rep capacity through a CCaaS partner’s system and sync information to Salesforce from the partner.
- Map service rep IDs from one system to another, and keep systems in sync.
- Run third-party bots from CCaaS partners and partner AI inside of the Service Console, together with Agentforce.
- Service reps remain firmly rooted within the Omni-Channel Console, even if your CCaaS partner system processes routing.
- Service reps transfer users between messaging conversations and voice calls within the same contact center, as needed.
- Supervisors get a comprehensive view of service rep metrics and embedded coaching and training solutions with Command Center for Service. This view aggregates data from all channels, including external channels that are connected with an API.
- Customer data is unified across all channels in Data 360.

## Setup Overview

To set up Partner Contact Center Messaging, download a managed package from AppExchange. If required by your CCaaS partner, create a connected app to integrate with Salesforce and the partner system. Create an Omni-Channel Flow for routing and then add a Messaging channel. As part of the setup flow, create a partner contact center or add your Messaging channel to a preexisting partner telephony contact center.

- **[Prepare Your Service Reps to Use Bring Your Own Channel for CCaaS](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_prepare_users.htm&release=264.0.0&type=5)**  
    Give service reps the Service Cloud User license and prepare the service console for Bring Your Own Channel for CCaaS.
- **[Prepare Your Salesforce Org for Bring Your Own Channel for CCaaS](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_prepare_org.htm&release=264.0.0&type=5)**  
    Before you set up Bring Your Own Channel for CCaaS, enable Omni-Channel, create a flow, and customize the service console.
- **[Create a Bring Your Own Channel for CCaaS Messaging Channel](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_create_channel.htm&release=264.0.0&type=5)**  
    To create a Bring Your Own Channel for Contact Center as a Service (CCaaS) messaging channel as part of a contact center, follow the setup flow.
- **[Manage External Routing Queues for a Partner Contact Center](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_partner_routing.htm&release=264.0.0&type=5)**  
    Although you can define routing logic using Salesforce queues, if you’re using external routing for your contact center, the partner system uses its own queues to process routing. To route messages and voice calls to a contact center queue, map a Salesforce queue to a partner queue. Messages and calls assigned to an unmapped queue aren’t routed at run time. The way you manage and map an externally routed queue for a contact center depends on whether your CCaaS vendor supports Queue Management for their integration.
- **[Add Messaging to a Partner Telephony Contact Center](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_add_messaging_to_voice_contact_center.htm&release=264.0.0&type=5)**  
    Add Messaging to a preexisting Voice contact center so that customers have multiple ways to reach reps. For a contact center with Salesforce Voice with Partner Telephony, add a Bring Your Own Channel for CCaaS Messaging channel. If you have a contact center with Service Cloud Voice with Partner Telephony from Amazon Connect, add Amazon Connect Chat and Messaging to the contact center by using Salesforce Contact Center with Amazon Connect.
- **[Set Up an Agentforce Service Agent for Bring Your Own Channel](https://help.salesforce.com/s/articleView?id=service.messaging_byoc_ccaas_ai_agent.htm&release=264.0.0&type=5)**  
    When you install a managed package to set up Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS, your Messaging or CCaaS partner vendor may include a sample outbound flow for an AI agent. Create your own AI agent and set up an inbound flow to fit your use case, for example, to route an inbound message to the agent. If your managed package doesn’t include a sample outbound flow, you can still create one and associate it with your AI agent.
- **[Route Data to Objects in Bring Your Own Channel for CCaaS](https://help.salesforce.com/s/articleView?id=service.messaging_pcc_parameters.htm&release=264.0.0&type=5)**  
    Optionally, use parameters, parameter mappings, and flows to route customer data to Salesforce objects for Bring Your Own Channel for CCaaS. This data gives service reps more context for who they’re messaging with. For example, create a Support Reason dropdown menu, and then route the customer’s input to the Messaging Session object.
- **[Uninstall Bring Your Own Channel for CCaaS](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_uninstall.htm&release=264.0.0&type=5)**  
    Remove a Bring Your Own Channel for CCaaS channel from your Salesforce org.