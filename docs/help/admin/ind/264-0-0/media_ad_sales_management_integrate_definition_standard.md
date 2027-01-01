---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a547f727b0674291e7be44d91c73fa560db1225acc114ed47162de1f578b8e4
title: Standard Integration Definition for Ad Sales Business Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_definition_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 871ec0c1ecff8b3e348f8495d6058d505b7cdd0ee25830455ffc4495caf32b65
description: The purpose-built AdServerIntegrationProvider standard provider comes with a preconfigured set of attributes that enable system integrators to define the external system API resources that ad sales business processes must make callouts to. System integrators must create an integration definition and use the standard provider to define the integration scope.
products:
  - Media
release: "264"
---
# Standard Integration Definition for Ad Sales Business Processes

The purpose-built AdServerIntegrationProvider standard provider comes with a preconfigured set of attributes that enable system integrators to define the external system API resources that ad sales business processes must make callouts to. System integrators must create an integration definition and use the standard provider to define the integration scope.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Required Configuration of Standard Integration Definition

The standard integration definition that system integration creates uses multiple Advertising Sales Management resources to get the publisher's ad sales data that must be sent to external systems. To ensure that the Advertising Sales Management resources are able to uniquely identify the standard integration definition, make sure that the developer name is AdServerIntegrationForAdSalesManagement.

The standard integration definition sends ad sales data from Salesforce to external servers in a predetermined format. To make sure that external ad servers are able to consume the ad sales data in a format that's accepted by the ad server, use a middleware for the integration. The integration definition can send ad sales data to the middleware and the middleware can transform the data in the format supported by the external ad server and then send the data to the external ad server. To learn about the format of the integraton definition's extrnal callout payloads, see [Outbound Integration Definition Resources in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_payload.htm&release=264.0.0&type=5 "The integration definition that the system integrator configures sends ad sales data to external ad server instances in a specific format. The predetermined format is designed to make sure that it is compatible with commonly used ad servers such as Google Ad Manager, FreeWheel, and Trinton Digital's TAP Advertising Server.")

In the integration definition, AdServerIntegrationProvider must be selected as the service provider. The service provider comes with these attributes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83543e79">Attribute Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83543e82">Attribute Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Named Credential</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The name of the named credential that contains the credentials of the external
              system that the integration definition must make callouts to.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Timeout (milliseconds)</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The number of milliseconds after which the integration definition's callout
              fails when there is no response from the external system.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Content-Type</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">
              <p>The type of resource from where the integration definition gets the data for
                the callout. The value must be: <span class="apiname">application/json</span>.</p>
              <p style="margin-bottom:0;">If a value
                isn't provided, the integration definition considers
                <span class="apiname">application/json</span> as the default value.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Check Availability API Path</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The external system API resource that the integration definition's callout must
              use to check the availability of ad placement units.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Create Line Items API Path</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The external system API resource that the integration definition's callout must
              use to create the line items of an order.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Create Order API Path</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The external system API resource that the integration definition's callout must
              use to create an order.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Perform Order Action API Path</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">
              <p>The external system API resource that the integration definition's callout must
                use to perform a set of actions on orders that are already available in the ad
                server instance. Here are the supported action types:</p>
              <ul>
                <li>ApproveOrder</li>

                <li>DeleteOrder</li>

                <li>PauseOrder</li>

                <li>ResumeOrder</li>

                <li>ArchiveOrder</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e79 ">Update Line Items API Path</td>

            <td data-label="Attribute Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d83543e82 ">The external system API resource that the integration definition's callout must
              use to update the line items of an order that's already available in the ad server
              instance.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important When you configure the API path attributes, ensure that the attributes values contain only the resource value that's unique to the callout. For example, if your named credential's URL is https://adserveradvantage\_gothammedia.com and the resource is https://adserveradvantage\_gothammedia.com/createorder, then specify only /createorder as the attribute value.

To ensure that media planners, sales reps, and ad operations specialists are able to make callouts to external systems using the integration procedure, ensure that you activate the integration definition.

#### See Also

- [_Salesforce Help_: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&language=en_US)