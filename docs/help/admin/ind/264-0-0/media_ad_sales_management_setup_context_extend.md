---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf8760bb857e5d30943262c56726d177f3622e42a5cc3a125fa671fd9941f45
title: Extend the Context Definitions for Ad Sales Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_context_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 858ecf18c0426cd16ab64f2988b6776b1980df7b4ff6ae161c013c365c9b36c8
description: The standard MediaPlanTransactionContext context definition consists of nodes and mappings for all objects that are required to execute all the typical tasks in an ad sales lifecycle. To enable media planners and sales reps to perform their everyday tasks related to media plans and orders, extend and activate the standard context definition. Along with the standard MediaPlanTransactionContext context definition, also extend the ProductDiscoveryContext context definition. The ProductDiscoveryContext context definition contains nodes and mappings that are required to display information about products to media planners and sales reps when they add products to media plans.
products:
  - Media
release: "264"
---
# Extend the Context Definitions for Ad Sales Lifecycle

The standard MediaPlanTransactionContext context definition consists of nodes and mappings for all objects that are required to execute all the typical tasks in an ad sales lifecycle. To enable media planners and sales reps to perform their everyday tasks related to media plans and orders, extend and activate the standard context definition. Along with the standard MediaPlanTransactionContext context definition, also extend the ProductDiscoveryContext context definition. The ProductDiscoveryContext context definition contains nodes and mappings that are required to display information about products to media planners and sales reps when they add products to media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91747e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91747e65 ">To extend context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91747e65 ">Context Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important When extending the MediaPlanTransactionContext context definition, admins can add nodes, mappings, and context tags to the new context definition based on their company's requirements but they can't remove the nodes, mappings, or context tags that are available by default.

## Extend MediaPlanTransactionContext Context Definition

1. From Setup, in the Quick Find box, enter Context Definitions and select it.
2. From the quick actions list of the MediaPlanTransactionContext context definition, click Extend.
    
    To extend a context definition, see [Extend a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&language=en_US).
3. Mark QuoteEntitiesMapping as the default mapping of the extended context definition.
    
    To set a mapping as default, see [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&language=en_US).
4. Activate the context definition.

## Extend ProductDiscoveryContext Context Definition

To learn about how you can extend the ProductDiscoveryContext context definition, see [Extend the ProductDiscoveryContext Context Definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&language=en_US).