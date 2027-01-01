---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64659789279f5647075c78c2280fca19221893e303835d05db17aae41506e39f
title: "Example: Track Registrations for a Campaign Goal in Marketing Planning and Operations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_components_goals_metric_use_cases_logical.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_metric_use_cases_logical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e83b9b53be1bf6ade9f798cbb5901f3bb51f8711facfd44672b5e44e6e849954
description: The events team at Northern Trail Outfitters (NTO) sets a goal on a webinar campaign to reach 2,000 registrations. The registrations come from an external system, with no campaign field. They want the goal to track registrations automatically, without manual updates. So, the admin ingests the registrations as a custom data object, joins that object to the campaign, and then creates a metric that counts registrations. Use this example when your metric's data has no campaign field, so you join it to the campaign in the semantic model.
products:
  - Marketing
release: "264"
---
# Example: Track Registrations for a Campaign Goal in Marketing Planning and Operations

The events team at Northern Trail Outfitters (NTO) sets a goal on a webinar campaign to reach 2,000 registrations. The registrations come from an external system, with no campaign field. They want the goal to track registrations automatically, without manual updates. So, the admin ingests the registrations as a custom data object, joins that object to the campaign, and then creates a metric that counts registrations. Use this example when your metric's data has no campaign field, so you join it to the campaign in the semantic model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50537e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50537e67 ">To model data and create metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50537e67 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">MI Data Specialist permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Ingest your data into Data 360 as a custom data model object and include a column that names the campaign.
    
    For example, ingest webinar registrations from your event platform. See [Create a Custom Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&language=en_US).
2. Add the custom object to your semantic model.
    
    See [Manage Data Objects in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_objects_manage.htm&language=en_US).
3. In the semantic model, join your object's campaign column to the campaign.
    
    See [Create a Relationship Between Data 360 Objects](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_relationship_create.htm&language=en_US).
4. Create a metric on the custom object for the result your goal tracks.
    
    For this goal, create a metric that counts registrations. See [Create a Metric for a Semantic Model in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&language=en_US).
5. Include a time dimension on the metric so that each linked goal pulls its actual within the goal's start and end dates.
    
    For example, base the metric on the registration date so that a campaign goal running from January 1 to March 31 counts the registrations in that quarter.

A goal owner links the registrations metric to the webinar campaign's goal. The goal then uses that join to find its campaign's registrations, and counts only the registrations within its start and end dates. If the join can't tie the data to a campaign, the goal counts nothing, and its actual stays 0.

#### See Also

- [_Salesforce Help:_ Set Up Metrics for Marketing Goals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_setup_metrics.htm&release=264.0.0&type=5 "With a semantic metric, a campaign goal calculates its actual from your Data 360 data and refreshes it daily without manual updates. Complete these tasks to make metrics available for goal owners to select for their goals.")