---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec79ae6968c6976c379a4c9c1460d7d14ce1a1e9819e94bf53232e4c0cbbd63b
title: Create an Enhanced Chat Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_embedded_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_embedded_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d900fab751f75deca2f72320f7db2713eece8db91832650190652c64d5c718c
description: To integrate agent conversations into your website, create a web deployment. For adaptive website implementations, create a custom web chat deployment to use the Enhanced Chat REST API for agent conversations outside of the standard Salesforce chat widget.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create an Enhanced Chat Deployment

To integrate agent conversations into your website, create a web deployment. For adaptive website implementations, create a custom web chat deployment to use the Enhanced Chat REST API for agent conversations outside of the standard Salesforce chat widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36264e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36264e38 ">To set up omni-channel flows, to create or change queues, AND to create
              Enhanced Chat deployment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36264e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Set up routing and queues to channel customer inquiries.
    1. [Create a new routing configuration](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US).
    2. [Create a queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US), and include the routing configuration created in the previous step.
2. Configure an omni-channel flow.
    1. [Create an omni-channel flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&language=en_US).
    2. Drag the **Route Work** action onto the flow canvas.
    3. Add a label to the action.
    4. For **Set Input Values | Record ID**, select the `recordId` variable that you created while setting up the flow in Step 2a.
    5. In the **Route To** field, select **Agentforce Service Agent**, and then select your agent to route the work item to.
    6. In the **Fallback Queue** field, select the queue that you configured in Step 1b.
    7. Activate the flow.
3. Create a messaging channel.
    1. [Create a new messaging channel](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US).
    2. Enter the domain of the website where you want to deploy the agent.
    3. Select the omni-channel flow as well as the fallback queue you have created earlier.
    4. Copy and save the code snippet on the Configuration page to add the messaging deployment to your website.
4. Create a custom client deployment to deliver a highly customized UI with the Enhanced Chat REST API.
    
    See [Configure a Custom Client Deployment for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_custom.htm&language=en_US).
5. Enable Enhanced Chat REST API.
    
    See [Enhanced Chat API](https://developer.salesforce.com/docs/service/messaging-api/overview).
6. Access the code snippet you saved in Step 3d, and copy the values.
    1. The 18-digit Organization ID (orgId).
    2. Enhanced Chat REST API base URL for your instance, such as.
        
        `https://myinstance.my.pc-rnd.salesforce-scrt.com`
    3. The developer name assigned during deployment creation.
7. Save the details in this format and keep them for when you configure the website connector.
    
    ```
    {
      "OrganizationId": "00D000000000000EAA",
      "DeveloperName": "agent_custom_client",
      "Url": "https://myinstance.my.pc-rnd.salesforce-scrt.com"
    }
    ```

#### See Also

- [_Salesforce Help:_ Configure an Enhanced Web Chat Deployment](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&language=en_US)
- [_Salesforce Help:_ Advanced Routing with Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&language=en_US)