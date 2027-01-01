---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec251f465ab4e6000ade4644a428d17c96fe00c174943435e738fcaaf816765a
title: Explore Advertising Sales Management Integration Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be495af8cd8e3babd0fd7faa519ccdf99610edf46b73c27746fa9f951dd8c20
description: System integrators can choose how they want to integrate external systems with Salesforce and make callouts to the external systems of the publisher's ad sales business. Before configuring the integrations, system integrations must decide their integration route.
products:
  - Media
release: "264"
---
# Explore Advertising Sales Management Integration Options

System integrators can choose how they want to integrate external systems with Salesforce and make callouts to the external systems of the publisher's ad sales business. Before configuring the integrations, system integrations must decide their integration route.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Send Data to External Systems

Publishers often manage their ad sales data across different systems, such as external ad servers that serve advertisements on the publisher's media properties and billing systems that manage billing and payments for advertisers and agencies. Here are the ways in which system integrators can send data to external systems:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104164e71">Method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104164e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104164e77">Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e71 ">Dynamic Revenue Orchestrator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e74 ">Enables system integrators to declaratively configure a workflow to sending ad
              sales data to external systems.</td>

            <td data-label="Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e77 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_dro.htm&amp;release=264.0.0&amp;type=5" title="System integrators can use the capabilities of Dynamic Revenue Orchestrator (DRO) to create a process that automatically create and amend order and order line items in the publisher's external ad server instance. System integrators can create a button on the Order page layout that enables sales reps to send order information and enables operations specialists to send amended line item information to the external ad server instance.">Ad
                    Server Integration with Dynamic Revenue Orchestrator</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.dro_dynamic_revenue_orchestrator.htm&amp;language=en_US" target="_blank">Fulfill Orders with Order Orchestration in
                    Revenue Cloud</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e71 ">Execute External Ad Sales Request action in Salesforce Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e74 ">Enables system integrators to send ad sales data to external systems as part of
              a business process.</td>

            <td data-label="Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e77 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_flow.htm&amp;release=264.0.0&amp;type=5" title="Advertising Sales Management provides the Execute External Ad Sales Request action in Salesforce Flow to enable system integrators to automate the process of sending advertisement campaign order information to external ad server instances. Unlike Dynamic Revenue Orchestrator, the action can be used in a flow that sends order data to ad servers in real-time or in batches as part of a larger business process. For example, if system integrators have already set up a flow to send updated advertiser and agency information to the ad server every night, they can add the Execute External Ad Sales Request action to the flow to ensure that order data is also sent at the same time.">Ad
                    Server Integration with Salesforce Flow</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=platform.platform_automation.htm&amp;language=en_US" target="_blank">Automate Your Business Processes with
                    Salesforce Flow</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e71 ">Mulesoft Direct</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e74 ">
              <p>Enables system integrators to use preconfigured Mulesoft Direct apps to send ad
                sales data to external systems. Media Cloud provides these preconfigured apps:</p>
              <ul>
                <li>Google Ad Manager</li>

                <li>FreeWheel</li>

                <li>WideOrbit WO Traffic</li>

                <li>Triton</li>

                <li>xG Linear</li>

              </ul>
            </td>

            <td data-label="Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d104164e77 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_mulesoft.htm&amp;release=264.0.0&amp;type=5" title="Media Cloud provides a set of purpose-built MuleSoft Direct apps that enable the integration between Advertising Sales Management and some of the most commonly used external ad servers, such as Google Ad Manager, FreeWheel, Triton, and xG Linear. The MuleSoft Direct apps are integration templates that system integrators can set up and extend based on the publisher's integration requirements.">Ad
                    Server Integration with Mulesoft Direct</a></li>

                <li><a href="https://developer.salesforce.com/docs/industries/media-cloud/guide/mulesoft-direct-integrations.html" target="_blank">MuleSoft Direct Integrations</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Get Ad Placement Availability Information from External Ad Servers for Media Plans

When configuring a media plan, media planners require the latest information about the availability status of ad placements in the publisher's external ad server instance. System integrators can work with the admin to complete the required set up to display availability status of ad placements in media plans. See [Integration to Show Availability of Ad Placements in Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_availability.htm&release=264.0.0&type=5 "Advertising Sales Management provides media planners the ability to check the status of ad placements in the publisher's external ad servers while preparing media plans. The availability status is represented by icons on the Available Status column of the Ad Placements table in media plans. System integrators with the help of admins must complete a set of tasks to display availability status of ad placements in media plans.").