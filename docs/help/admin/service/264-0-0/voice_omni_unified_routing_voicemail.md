---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dffce619198ea67bce2f58e19e04f9eb77c1628935dd54200acfda620fee4159
title: Configure Voicemail with Omni-Channel Unified Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_omni_unified_routing_voicemail.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing_voicemail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c980996d84f16e34e98f406a2d2a035f12382a375be1900b9e066e30d7519e
description: Configure voicemail support for a contact center that is set up for Omni-Channel Unified Routing.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Voicemail with Omni-Channel Unified Routing

Configure voicemail support for a contact center that is set up for Omni-Channel Unified Routing.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73716e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73716e72 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73716e72 ">Customize Application AND Manage Call Centers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73716e72 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73716e72 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Configure Unified Routing](https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing_configure.htm&release=264.0.0&type=5 "Configure Omni-Channel Unified Routing for voice calls as part of contact center creation or incorporate it into your preexisting contact center. Omni-Channel Unified Routing uses Salesforce Omni-Channel as the routing engine. This means that you manage reps, queues, routing logic, rep statuses, and Command Center for Service directly in Salesforce. Use Amazon Connect to fulfill certain telephony requirements only.") for a contact center.

1. In Amazon Connect, select **Routing** and then select **Flows**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note These instructions reference sample Amazon Connect flows for admins setting up Omni-Channel Unified Routing in a brand new contact center. For a contact center with preexisting flows, interpret the steps and referenced flows according to your current setup.
2. If you’re using our sample flows, open the **Sample SCV Voicemail Subflow for Omni Routing** flow. Otherwise, edit your preexisting flow. If needed, import the [sample flow](https://github.com/service-cloud-voice/examples-from-doc/blob/main/ContactFlows/Sample_SCV_Voicemail_Subflow_For_Omni_Routing) into your Amazon Connect instance by downloading it from GitHub and then selecting **Create flow** and **Create customer queue flow** in Amazon Connect. For instructions on how to import flows, see the [Import/export flows page](https://docs.aws.amazon.com/connect/latest/adminguide/contact-flow-import-export.html) in the Amazon Connect Administrator Guide.
3. Update the sample subflow or your preexisting flow.
    1. In the Invoke AWS Lambda function block named **Cancel routing**, update the Function ARN. Under **Set manually**, select a function that is prepended with the name of your contact center instead of a placeholder function name.
        
        ![Opened Invoke AWS Lambda Function block with Function ARN area, Set manually selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_voicemail_subflow_setup.png)
    2. Optionally, to change the greeting prompts or adjust the interruption period for how often the IVR menu plays, update the Loop prompts block named **Waiting loop**.
        
        ![Opened Loop prompts block with configurations for the waiting loop](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_voicemail_waiting_loop.png)
4. In Amazon Connect, select **Routing** and then select **Flows**.
5. If you’re using our sample flows, edit the **Sample SCV Omni-Channel Subflow - Omni Routing With Case Creation** flow. Otherwise, edit your preexisting inbound flow.
    1. Delete the **Transfer to flow** block that appears after the **Set working queue** block.
    2. Add a **Set customer queue flow** block, and place it in the flow after the **Set working queue** block. In the **Set customer queue flow** block, select the customer queue flow you created and imported in Step 3.
    3. Add a **Set recording and analytics behavior** block, and place it in the flow after the **Set customer queue flow** block. Configure this block according to your business needs.
    4. Add a **Transfer to queue** block, and place it in the flow after the **Set recording and analytics behavior** block.
        
        Here’s an example of a modified flow.
        
        ![Opened Loop prompts block with configurations for the waiting loop](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omni_unified_routing_voicemail_flow_edits.png)
6. Save your work and publish the flow.