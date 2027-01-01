---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 334ae6a5b803ec60d0c7a0c00324da751180461aad6229218e74fb9d2d755806
title: Set Up Price Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_price_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_price_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0198b4820554d3940fa2e4630af10420ff3da8e9f98715ee84232c1ad8bbbbd
description: Sales reps can set a new price when they amend an asset instead of applying only a discount amount or discount percent.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Price Amendments

Sales reps can set a new price when they amend an asset instead of applying only a discount amount or discount percent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52817e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52817e74 ">To update revenue settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52817e74 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Revenue Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

The Sales Price Amendments setting controls price amendment behavior for quote and order lines. It's turned off by default in existing orgs and turned on by default in new orgs.

1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
2. Turn on Sales Price Amendments.
3. Update the pricing procedure selected in Revenue Settings to set the amended price.
    
    1. In Pricing Procedure Builder, open the procedure selected in Revenue Settings. For example, to set the net unit price when the pricing source is the last transaction, add a List Group element after the Assignment element that assigns the EffectiveFrom date to PricingDate.
    2. In the List Group element, configure the List Operation with these conditions.
        
        - Filter Condition Requirements: All Conditions Are Met (AND)
        - Resource: ItemPricingSource, Operator: Is Not Null
        - Resource: ItemPricingSource, Operator: Equals, Value: LastTransaction
    3. In the List Group element, add an Assignment element, and map these variables.
        
        - Input Variable: InputUnitPrice
        - Output Variable: NetUnitPrice
    
    To know more about these pricing elements, see [List Group and List Operation](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&language=en_US) and [Map Context Tag Data Using Assignment Element](https://help.salesforce.com/s/articleView?id=ind.pricing_assignment.htm&language=en_US). To edit a pricing procedure, see [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).