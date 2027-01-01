---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8d6195f6a439d4f9674a56740f919d7e7981a9696d027157e34d6576a571f8e
title: Ad Server Integration with Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_dro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_dro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f82c411bc62185e5ed1caa1b3daa859e020c399587f02ea644fa869d8cbc230
description: System integrators can use the capabilities of Dynamic Revenue Orchestrator (DRO) to create a process that automatically create and amend order and order line items in the publisher's external ad server instance. System integrators can create a button on the Order page layout that enables sales reps to send order information and enables operations specialists to send amended line item information to the external ad server instance.
products:
  - Media
release: "264"
---
# Ad Server Integration with Dynamic Revenue Orchestrator

System integrators can use the capabilities of Dynamic Revenue Orchestrator (DRO) to create a process that automatically create and amend order and order line items in the publisher's external ad server instance. System integrators can create a button on the Order page layout that enables sales reps to send order information and enables operations specialists to send amended line item information to the external ad server instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Dynamic Revenue Orchestration Setup

Before system integrators can use Dynamic Revenue Orchestrator to configure processes, system integrators must work with the admin to setup Dynamic Revenue Orchestrator in Salesforce. See:

- [Turn On Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_dynamic_revenue_orchestrator.htm&language=en_US)
- [Use Context Definitions in Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_use_context_definitions.htm&language=en_US)
- [Create Custom Context Definitions for Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_steps_to_create_a_custom_context_definition.htm&language=en_US)
- [Create Fulfillment Users for Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_add_a_fulfillment_user.htm&language=en_US)
- [Permission Sets in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&language=en_US)

## Integration Definitions for Ad Sales Business Tasks

System integrators must first decide which tasks that they you want to automate using Dynamic Revenue Orchestrator. Based on the list of tasks to automate, the system integrator must work with the admin to create standard integration definitions for each task. The integration definitions connect each task with the parent integration definition that makes callouts to the publisher's external ad server. The child integration definitions for each task must use the AdServerActionBasedIntegrationProvider standard provider.

To learn about the parent integration definition, see [Integration Definition for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition.htm&release=264.0.0&type=5 "Integration definitions are the connective tissue between Salesforce and external systems. Integration definitions enable various Salesforce capabilities such as Dynamic Revenue Orchestrator, Salesforce Flow, and Mulesoft Direct apps make callouts to external systems. Advertising Sales Management comes with a standard provider that you can use to configure an integration definition for your ad sales business processes or you can create an Apex-based integration definition."). Here's the required configuration of the child integration definitions based on the task that they represent:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60224e116">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60224e119">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Create order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: CREATE_ORDERS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Create line items</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: CREATE_LINE_ITEMS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Approve order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: PERFORM_ORDER_ACTION</li>

                <li>Order Action Type: ApproveOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Pause order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: PERFORM_ORDER_ACTION</li>

                <li>Order Action Type: PauseOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Update line item</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: UPDATE_LINE_ITEMS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Resume order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: PERFORM_ORDER_ACTION</li>

                <li>Order Action Type: ResumeOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Delete order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: PERFORM_ORDER_ACTION</li>

                <li>Order Action Type: DeleteOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e116 ">Archive order</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d60224e119 ">
              <ul>
                <li>Standard Provider: AdServerActionBasedIntegrationProvider</li>

                <li>Action: PERFORM_ORDER_ACTION</li>

                <li>Order Action Type: ArchiveOrder</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Workspace for Ad Sales Business Processes

System integrators can create a fulfillment workspace for all the tasks related to sending advertisement campaign order data to external ad server instances. The workspace can consist of step groups. Step groups represent sequential workflows such as creating orders, preforming order actions, and updating line items in case of order amendment. See [Create a Workspace Fulfillment](https://help.salesforce.com/s/articleView?id=ind.dro_create_a_fulfillment_workspace.htm&language=en_US).

## Step Group to Create Orders in External Ad Servers

In the step group for sending order and ad placement configuration data to external ad servers, create these dependent steps.

- To create orders
- To create line items in orders
- To approve orders

For the step group, system integrators can configure a product fulfillment scenario. The fulfillment scenario decides which orders are eligible for the step group. For the step group that creates, you can select Add as the action. See:

- [Create a Fulfillment Step Definition Group](https://help.salesforce.com/s/articleView?id=ind.dro_create_a_fulfillment_step_definition_group.htm&language=en_US)
- [Add a Fulfillment Step Definition to a Fulfillment Step Group](https://help.salesforce.com/s/articleView?id=ind.dro_add_a_fulfillment_step_to_a_fulfillment_step_group.htm&language=en_US)
- [Set Dependencies Between Fulfillment Steps](https://help.salesforce.com/s/articleView?id=ind.dro_set_dependencies_between_fulfillment_steps.htm&language=en_US)
- [Configure Scenarios for a Fulfillment Step Definition Group](https://help.salesforce.com/s/articleView?id=ind.dro_configure_scenarios_for_a_fulfillment_step_definition_group.htm&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

![Create order, create line items, and approve order step group in Fulfillment Workspace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/dro_create_order.png)

## Step Group for Amended Orders in External Ad Servers

In the step group to manage tasks related to order amendments, create these dependent steps.

- To pause orders
- To update line items in orders
- To resume orders

To ensure that the step group is only executed for amended orders, select Amend as the action for the step group's fulfillment scenario.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

![Manage order step group in Fulfillment Workspace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/dro_manage_order.png)

## Step Groups for Order Management in External Ad Servers

The workspace for the ad sales business processes can consist of another step group that consists of independent steps that support tasks related to managing orders in the external ad server such as deleting and archiving orders.

## Quick Action to Submit Orders to Dynamic Revenue Orchestrator

Admins can create a flow with the Submit Order action to automate the process of submitting activated orders to the workspace for advertisement campaign orders and associate the flow with a quick action on the Order page layout. See [Submit Order Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_order.htm) in Revenue Cloud Developer Guide.

## Information Sent to Ad Servers by Dynamic Revenue Orchestrator

See [Outbound Integration Definition Resources in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_payload.htm&release=264.0.0&type=5 "The integration definition that the system integrator configures sends ad sales data to external ad server instances in a specific format. The predetermined format is designed to make sure that it is compatible with commonly used ad servers such as Google Ad Manager, FreeWheel, and Trinton Digital's TAP Advertising Server.") to learn about the structure in which advertising campaign order data is sent to external systems.