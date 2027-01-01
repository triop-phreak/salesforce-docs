---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6069796d84048a1924250637287ae0300136ff006a6155e2d67ad8844d5d24
title: "Example: Track Delivered Emails for a Campaign Goal in Marketing Planning and Operations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_components_goals_metric_use_cases_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_metric_use_cases_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 002ad1e331314878130795b6f146a78c9a7bd5c347798eb1e17090b4187f6f34
description: The marketing team at Northern Trail Outfitters (NTO) sets a goal on an email campaign to deliver 50,000 marketing emails. They want the goal to track delivered emails automatically, without manual updates. Because the email data in Marketing Intelligence already includes the campaign, the admin creates one metric that counts delivered emails. Use this example when your metric's data already stores the campaign.
products:
  - Marketing
release: "264"
---
# Example: Track Delivered Emails for a Campaign Goal in Marketing Planning and Operations

The marketing team at Northern Trail Outfitters (NTO) sets a goal on an email campaign to deliver 50,000 marketing emails. They want the goal to track delivered emails automatically, without manual updates. Because the email data in Marketing Intelligence already includes the campaign, the admin creates one metric that counts delivered emails. Use this example when your metric's data already stores the campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84783e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84783e67 ">To model data and create metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84783e67 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">MI Data Specialist permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Confirm that your metric's data object already stores the campaign.
    
    For example, the Bulk Email Message data object in the Marketing Intelligence semantic model already includes a campaign field, so you're ready to use it. To see which data objects connect to a campaign, see [Unified Marketing Intelligence Semantic Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_unified_semantic_data_model.htm&language=en_US).
2. Create a metric on that data object for the result your goal tracks.
    
    For this goal, create a metric on Bulk Email Message that counts delivered marketing emails. See [Create a Metric for a Semantic Model in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&language=en_US).
3. Include a time dimension on the metric so that each linked goal pulls its actual within the goal's start and end dates.
    
    For example, base the metric on the send date so that a campaign goal running from January 1 to March 31 counts the emails delivered that quarter.

#### See Also

- [_Salesforce Help:_ Set Up Metrics for Marketing Goals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_setup_metrics.htm&release=264.0.0&type=5 "With a semantic metric, a campaign goal calculates its actual from your Data 360 data and refreshes it daily without manual updates. Complete these tasks to make metrics available for goal owners to select for their goals.")