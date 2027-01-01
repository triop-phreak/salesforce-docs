---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85b261071a2b55320b3c99499374ee90f62216285c9e377dd07f2eae3f49212e
title: Transfer Voice Calls with Omni-Channel Unified Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_omni_unified_routing_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07dc9ede64fc461dd62145dded83176e2dde240eef75e33502c385283d60a683
description: Transfer voice calls from one rep to a rep, queue, or Omni-Channel flow. Transferring to a flow allows you to use complex business logic and skill-based criteria within the flow to determine the next transfer target. Use Salesforce for last-mile routing with Omni-Channel Unified Routing instead of routing calls with Amazon Connect.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Transfer Voice Calls with Omni-Channel Unified Routing

Transfer voice calls from one rep to a rep, queue, or Omni-Channel flow. Transferring to a flow allows you to use complex business logic and skill-based criteria within the flow to determine the next transfer target. Use Salesforce for last-mile routing with Omni-Channel Unified Routing instead of routing calls with Amazon Connect.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106421e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106421e72 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106421e72 ">Customize Application AND Manage Call Centers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106421e72 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106421e72 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Configure Omni-Channel Unified Routing](https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing_configure.htm&release=264.0.0&type=5 "Configure Omni-Channel Unified Routing for voice calls as part of contact center creation or incorporate it into your preexisting contact center. Omni-Channel Unified Routing uses Salesforce Omni-Channel as the routing engine. This means that you manage reps, queues, routing logic, rep statuses, and Command Center for Service directly in Salesforce. Use Amazon Connect to fulfill certain telephony requirements only.") for a contact center. For call transfers, your contact center must have a holding queue in Salesforce that’s mapped to a working queue in Amazon Connect.

## Configure Call Transfers with Omni-Channel Flows in Amazon Connect

First, take the next steps to configure voice call transfers with Omni-Channel Unified Routing in Amazon Connect.

1. To go to the Amazon Connect Admin Dashboard associated with your contact center, navigate to the Contact Center Details section in Salesforce and click **Telephony Provider Settings**.
2. In Amazon Connect, select **Routing**, then **Flows**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note
    
    - New contact centers include access to Unified Routing sample flows directly in Amazon Connect. For preexisting contact centers, download JSON files from the [Sample Salesforce Voice flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) page in GitHub and import them into your Amazon Connect instance. Select Create flow to import instead of selecting a specific flow type. For instructions on how to import flows, see the [Import/export flows](https://docs.aws.amazon.com/connect/latest/adminguide/contact-flow-import-export.html) page in the Amazon Connect Administrator Guide. After importing, make sure to update Invoke AWS Lambda function blocks by selecting a lambda that matches your contact center instance.
    - These instructions reference sample Amazon Connect flows for admins setting up Omni-Channel Unified Routing in a brand new contact center. For a contact center with preexisting flows, interpret the steps and referenced flows according to your current setup.
3. Edit the Sample SCV Transfer Flow For Omni Routing Transfers flow or your preexisting transfers flow according to your business needs.
    
    While Salesforce provides sample Amazon Connect flows as a reference, each organization usually adds unique business logic to their flow implementations. If you are updating an Amazon Connect flow to enable transfers with Omni-Channel Unified Routing, reference the example flow (Sample SCV Transfer Flow For Omni Routing Transfers) and keep these considerations and requirements in mind.
    
    ![Sample SCV Omni-Channel Subflow For Omni Routing Transfers with callouts on a Set routing criteria block, Invoke AWS Lambda function block, and Set working queue block](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_flow_considerations_transfer.png)
    
    1. Include a **Set routing criteria** block (1) before the Invoke AWS Lambda function block that invokes the routeVoiceCall method.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note If you’re an existing Omni-Channel Unified Routing customer and you use the executeOmniFlow method to transfer to a rep or queue, we recommend migrating to the routeVoiceCall method. The routeVoiceCall method supports transfer to flow as well as transfer to rep and queue.
        
        ![Set routing criteria block with Set manually selected, Requirements lists a Requirement type of Predefined attribute and a Routing (True) >= 1 requirement and Expiration set to Never expire.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni-unified-routing-set-routing-criteria.png)
    2. The Invoke AWS Lambda function block should call the routeVoiceCall method for the InvokeTelephonyIntegrationAPIFunction for your contact center. The routeVoiceCall method routes or transfers calls to a rep, queue, or Omni-Channel flow, and creates a PendingServiceRequest. Configure the block with these parameters:
        
        - routingTarget (Required): Set the **Destination Key** to `routingTarget` dynamically to a Namespace of **User-defined** and **Key** of `transferTarget`. We automatically populate the transfer target value based on the rep's selected transfer target. The value can be a Salesforce agent or user ID, queue ID, or Omni-Channel flow ID.
        - fallbackQueue (Optional): When an Omni-Channel flow is specified as the routing target, set the fallback queue to the Salesforce queue ID to use as a fallback if the flow can't determine a routing target.
        - flowInput (Optional): When an Omni-Channel flow is specified as the routing target, use this prefix to pass additional custom input parameters to the flow.
        
        ![Invoke AWS Lambda function block with two function input parameters. First has Destination Key methodName, Set manually selected, and Value of routeVoiceCall. Second has Destination Key of routingTarget, Set dynamically selected, Namespace is User defined, and Key is transferTarget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_transfer_omni_routing_flow_considerations_routevoicecall.png)
    3. To use the holding queue approach that we recommend, the **Set working queue** block (3) should be set **By Queue** manually to the working (holding) queue.
        
        ![Set working queue block with By queue selected, Set manually selected, and the holding queue selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni-unified-routing-config-set-working-queue.png)
4. Save your work and publish the flow.
5. In Amazon Connect, select **Routing** and then select **Quick connects**.
6. Select **Quick Connect for Omni-Channel Flow Transfers**.
7. In **Quick connect details**, under **Flows**, select the name of the Amazon Connect contact flow that you edited in Step 4: **Sample SCV Transfer Flow For Omni Routing Transfers**.
    
    ![For the Quick connect details, Type is Queue, Queue is BasicQueue, and the selected Flow is Sample SCV Transfer Flow For Omni Routing Transfers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_transfer_quick_connect.png)
8. To configure external phone numbers to show up as transfer targets so reps can transfer voice calls to external contacts outside of your Salesforce org, add a quick connect for each external phone number and add these to the queues.

## Finalize Call Transfers with Omni-Channel Flows in Salesforce

Configure the final steps for voice call transfers with Omni-Channel Unified Routing in Salesforce.

1. From Setup, enter and select `Amazon Contact Centers`. Select your Amazon Connect Contact Center.
2. In the Contact Center Details section, in the **Quick Connect for Omni-Channel Flow Transfers** field select the **Quick Connect for Omni-Channel Flow Transfers** Amazon Connect quick connect.
    
    ![Select the Quick Connect for Omni-Channel Flow Transfers in the Contact Center details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_transfer_contact_center_quick_connect_selection.png)

#### See Also

- [_Amazon Connect Administrator Guide_: Create Quick Connects in Amazon Connect](https://docs.aws.amazon.com/connect/latest/adminguide/quick-connects.html)
- [_Salesforce Voice with Telephony Providers Implementation Guide_: InvokeTelephonyIntegrationApiFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invoketelephonyintegration.html)