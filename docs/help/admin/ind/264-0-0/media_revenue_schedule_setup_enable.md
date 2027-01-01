---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6f592a6ca100005f604c4389e5f9575b713b44b8a8837f45245c7d1eb89fe1b
title: Configure Features for Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc2669a8786ac7bccd9d66d4de1e15f8e7aad1173df0ff03f3b770ad94ae43d
description: Turn on setting in your org that enable sales teams to generate revenue schedules and track actual revenue realized over time for opportunities.
products:
  - Media
release: "264"
---
# Configure Features for Revenue Schedules for Media

Turn on setting in your org that enable sales teams to generate revenue schedules and track actual revenue realized over time for opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25099e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25099e63 ">To enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25099e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Set up product schedules.
    
    Salesforce offers two types of product schedules: revenue-based and quantity-based. For your media business, you required to only set up revenue-based product schedules.
    
    1. Enable revenue scheduling.
    2. Add the Revenue Schedule Enabled field to the Product page layout.
    3. Provide the profiles that are assigned to users who create revenue schedules access to the Revenue Scheduling Enabled field on the Product object.
    
    See [Enable Product Schedules](https://help.salesforce.com/s/articleView?id=sales.enabling_schedules.htm&language=en_US).
2. Set up opportunity teams.
    1. [Enable Team Selling](https://help.salesforce.com/s/articleView?id=sales.teamselling_enabling.htm&language=en_US).
    2. [Add opportunity team roles unique to your company](https://help.salesforce.com/s/articleView?id=sales.teamselling_customize_roles.htm&language=en_US).
3. [Enable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_enable.htm&type=5&language=en_US).