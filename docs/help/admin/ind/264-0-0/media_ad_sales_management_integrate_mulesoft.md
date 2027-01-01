---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b90ae5cd7c7c55482ade70bb59247a048ef00f7448bfb6016205554f1dbc014d
title: Ad Server Integration with MuleSoft Direct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_mulesoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_mulesoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e2a884ae8bb4b05eebc52fa767d23b9d9b3fad91ef2df807a3bd6a2a84f983
description: Media Cloud provides a set of purpose-built MuleSoft Direct apps that enable the integration between Advertising Sales Management and some of the most commonly used external ad servers, such as Google Ad Manager, FreeWheel, Triton, and xG Linear. The MuleSoft Direct apps are integration templates that system integrators can set up and extend based on the publisher's integration requirements.
products:
  - Media
release: "264"
---
# Ad Server Integration with MuleSoft Direct

Media Cloud provides a set of purpose-built MuleSoft Direct apps that enable the integration between Advertising Sales Management and some of the most commonly used external ad servers, such as Google Ad Manager, FreeWheel, Triton, and xG Linear. The MuleSoft Direct apps are integration templates that system integrators can set up and extend based on the publisher's integration requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

Here are the resources that system integrators can use to understand how to set up and configure the MuleSoft Direct app for ad server integration:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95175e63">Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95175e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e63 "><a href="https://developer.salesforce.com/docs/industries/media-cloud/guide/mulesoft-direct-integrations.html" target="_blank">MuleSoft Direct Integrations</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e66 ">Learn about the list of MuleSoft Direct apps provided by Media Cloud.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e63 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&amp;language=en_US" target="_blank">Enable Access to MuleSoft Direct
                    Integrations</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&amp;language=en_US" target="_blank">Connect Your Salesforce and MuleSoft
                    Instances</a></li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e66 ">Learn how to set up MuleSoft Direct.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e63 "><a href="https://help.salesforce.com/s/articleView?id=ind.extend_your_application.htm&amp;language=en_US" target="_blank">Extend Your Integration App</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e66 ">Learn how to extend the MuleSoft Direct integration app based on your
              requirements.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e63 "><a href="https://developer.salesforce.com/docs/industries/media-cloud/references/adtech_api?meta=Summary" target="_blank">Media AdTech Integrations API</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95175e66 ">Learn about the structure of the ad sales data that's sent to external ad
              servers by the MuleSoft Direct apps.</td>

          </tr>
        </tbody>
      </table>

To integrate Google Ad Manager (GAM) to Media Cloud via MuleSoft:

- Review the MuleSoft Direct section in [Explore Advertising Sales Management Integration Options](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_explore.htm&type=5&language=en_US)
- Create a named credential for external callouts. For more information, see [Create a Named Credential for External Callouts in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_named_credential.htm&type=5&language=en_US)
- Configure integration definition. For more information, see [Integration Definition for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition.htm&type=5&language=en_US)
- Configure the API endpoints. For more information, see [Media AdTech Integrations API](https://developer.salesforce.com/docs/industries/media-cloud/references/adtech_api?meta=Summary).

System integrators can use Dynamic Revenue Orchestrator (DRO) or Salesforce Flow to build processes that automatically create and amend orders and line items within the publisher's external ad server. For more information, see [Ad Server Integration with Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_dro.htm&type=5&language=en_US) and [Ad Server Integration with Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_flow.htm&type=5&language=en_US).