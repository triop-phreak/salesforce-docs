---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a761e3a152d60edfe63d1341d388a4d90d5619e7116a849ab4018a057c953a8
title: Ad Server Integration with Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d574f008b554e885b71aba6ccd5ac83eaf78770483caa17cbbdebb205a749ef
description: Advertising Sales Management provides the Execute External Ad Sales Request action in Salesforce Flow to enable system integrators to automate the process of sending advertisement campaign order information to external ad server instances. Unlike Dynamic Revenue Orchestrator, the action can be used in a flow that sends order data to ad servers in real-time or in batches as part of a larger business process. For example, if system integrators have already set up a flow to send updated advertiser and agency information to the ad server every night, they can add the Execute External Ad Sales Request action to the flow to ensure that order data is also sent at the same time.
products:
  - Media
release: "264"
---
# Ad Server Integration with Salesforce Flow

Advertising Sales Management provides the Execute External Ad Sales Request action in Salesforce Flow to enable system integrators to automate the process of sending advertisement campaign order information to external ad server instances. Unlike Dynamic Revenue Orchestrator, the action can be used in a flow that sends order data to ad servers in real-time or in batches as part of a larger business process. For example, if system integrators have already set up a flow to send updated advertiser and agency information to the ad server every night, they can add the Execute External Ad Sales Request action to the flow to ensure that order data is also sent at the same time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Common Business Scenarios Supported by the Action

 
| Business Scenario | Example |
| --- | --- |
| The publisher wants to send advertisement campaign order to the external ad server once a day. | Create a scheduled flow to filter new and changed orders and line items that must be sent to the publisher's ad server instance and then use the Execute External Ad Sales Request action in a loop to send the data. |
| The publisher wants to enable sales reps to send their advertisement campaign orders to the external ad server when orders are activated. | Create either a screen flow or an triggered flow to get the details of the order and line items that must be sent to the publisher's ad server instance and then use the Execute External Ad Sales Request action to send the data. |
| The publisher wants to ensure that ad operations specialists can send amended orders to the external ad server when amended orders are activated. | Create an triggered flow to get the details of the order and line items, check whether the order is for an amendment, and then use the Execute External Ad Sales Request action to send the data. |
| The publisher wants to ensure that only line items that represent ad placements are sent to the external ad server. | Create a flow to find the find the order line items that represent ad placements and then send use the Execute External Ad Sales Request action to send the order and filtered line item data. |

## Integration Definition for Execute External Ad Sales Request Action

The system integrators must create either a standard or an Apex-based integration definition for the Execute External Ad Sales Request action. The action uses the integration definition to make callouts to the external ad server. See [Integration Definition for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition.htm&release=264.0.0&type=5 "Integration definitions are the connective tissue between Salesforce and external systems. Integration definitions enable various Salesforce capabilities such as Dynamic Revenue Orchestrator, Salesforce Flow, and Mulesoft Direct apps make callouts to external systems. Advertising Sales Management comes with a standard provider that you can use to configure an integration definition for your ad sales business processes or you can create an Apex-based integration definition.").

## Key Input and Output Parameters of Execute External Ad Sales Request Action

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75992e145">Parameter Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75992e148">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75992e151">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d75992e145 ">Input</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Synchronous Request</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">Indicate whether the action must instantly callout to the external ad server or
              make the callout asynchronously.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Order ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">The ID of the order whose data must be sent to the external ad server.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Order Item IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">The list of order line items whose data must be sent to the external ad
              server.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Request Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">
              <p>Specify the task for which the callout to the external ad server is being made.
                Possible values are:</p>
              <ul>
                <li>CREATE_ORDERS</li>

                <li>CREATE_LINE_ITEMS</li>

                <li>UPDATE_LINE_ITEMS</li>

                <li>PERFORM_ORDER_ACTION</li>

                <li>CHECK_AVAILABILITY.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Order Action Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">
              <p>Specify the type of order action for which the callout to the external ad
                server is being made. This parameter is only applicable when the value for the
                Request Type parameter is PERFORM_ORDER_ACTION. Possible values are:</p>
              <ul>
                <li>ApproveOrder</li>

                <li>ArchiveOrder</li>

                <li>DeleteOrder</li>

                <li>PauseOrder</li>

                <li>ResumeOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d75992e145 ">Output</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Response Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">The message that's sent by the job that executes the external ad server
              callout.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Request ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">The unique ID of either the Salesforce job that makes the asynchronous callout
              to the ad server or the request ID sent by the external ad server for synchronous
              callouts.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e148 ">Request ID Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75992e151 ">Informs whether the request ID is for an asynchronous or a synchronous
              callout.</td>

          </tr>
        </tbody>
      </table>

## Information Sent to Ad Servers by Execute External Ad Sales Request Action

See [Outbound Integration Definition Resources in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_payload.htm&release=264.0.0&type=5 "The integration definition that the system integrator configures sends ad sales data to external ad server instances in a specific format. The predetermined format is designed to make sure that it is compatible with commonly used ad servers such as Google Ad Manager, FreeWheel, and Trinton Digital's TAP Advertising Server.") to learn about the structure in which advertising campaign order data is sent to external systems.

#### See Also

- [_Salesforce Help_: Automate Your Business Processes with Salesforce Flow](https://help.salesforce.com/s/articleView?id=platform.platform_automation.htm&language=en_US)