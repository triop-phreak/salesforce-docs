---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11af4c4bdc93c0a0eda44224ee7c3d190c2d5d848ca3dfddc7928f889ceab6e1
title: Set Up Product Configurator for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e161e5b017bcb610c858f60dc66644bf4147d87fe16478b97fb326db76fc54
description: The ad sales admin can design attibute-based rules for products and services. For example, a simple rule can hide invalid attributes when media planners and sales reps configure the an ad placement in a media plan. Admins must set up Product Configurator to enable ad sales admins to create product attribute rules.
products:
  - Media
release: "264"
---
# Set Up Product Configurator for Advertising Sales Management

The ad sales admin can design attibute-based rules for products and services. For example, a simple rule can hide invalid attributes when media planners and sales reps configure the an ad placement in a media plan. Admins must set up Product Configurator to enable ad sales admins to create product attribute rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27257e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27257e62 ">To set up Product Configurator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27257e62 ">Product Configurator permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a rule library for Product Configurator.
    
    1. Use the custom context definition that you have created and activated by extending the standard MediaPlanTransactionContext context definition to create a Configurator type rule library.
    2. Activate the rule library's automatically created version.
    
    See [Set Up Rules in Standard Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_configuration_rules.htm&language=en_US).
2. Select Standard Configurator as the rule engine to use for media product rules.
    
    See [Specify Which Rule Engine to Use](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&language=en_US).