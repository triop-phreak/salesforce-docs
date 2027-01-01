---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0370630b4d77a14e777d0bbd296ecd9c48efde4a595c32cba3f41a9785531bdb
title: Enable Features for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ee4501978411ee31700f36d4af6333cd6dd89e353d19a3389ea6ec285ee563
description: Turn on settings in your org that enable Advertising Sales Management and its associated features.
products:
  - Media
release: "264"
---
# Enable Features for Advertising Sales Management

Turn on settings in your org that enable Advertising Sales Management and its associated features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90674e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90674e65 ">To enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90674e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To add default the Ad Availability View Configuration records that decide the behaviour of media proposals and media plans to the org:
    
    1. From Setup, in the Quick Find box, enter Media Cloud Settings and select it.
    2. Turn on **Default Ad Availability View Configuration Records**.
    
    To learn about how to work with Ad Availability View Configuration records, see [Media Proposal and Plan Customizations with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config.htm&language=en_US).
2. To access the context definition provided with Advertising Sales Management, turn on [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).
    
    To learn about how to work with the MediaPlanTransactionContext, see [Context Definition for Ad Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context.htm&language=en_US).
3. Turn on Revenue Cloud features that enable ad sales admins to add the publisher's product portfolio and manage product pricing, and enable media planners, sales reps, and ad operations specialists to manage the publisher's ad sales business.
    
    1. Turn on Enable Revenue Cloud Features.
    2. Set up quotes.
    3. Set up orders.
    4. Turn on Salesforce Pricing.
    5. Save the Assetize Order flow as a new flow.
    6. Turn on Instant Pricing.
    7. Turn on Configure Products at Runtime.
    8. Turn on Set Up Configuration Rules with Business Rules Engine.
    
    See [Enable Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.configure_transaction_management_settings.htm&language=en_US).
4. (Optional) To enable media planners and sales reps to create contracts for their media plans, turn on [Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&language=en_US).