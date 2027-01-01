---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d3dbb1705e7918d958787f30fd89c910b6fd42e8fd64c5884fa3c1cd2de7f8
title: Set Product Goal Measures for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_provider_activity_goal_measure_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goal_measure_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e54ba7b3cd2fa3d47df9947fe2b6ac173febec60f774509b9220649b07566a4
description: Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.
products:
  - Life Sciences
release: "264"
---
# Set Product Goal Measures for Activity Plans

Create a highly targeted activity plan that measures performance not just on the activity, but on the specific product being promoted. Link products to individual sales activities that you've defined for each account. Assign a unique weight to each product to strategically prioritize certain items within a weighted goal plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94921e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94921e66 ">To set product goal measures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94921e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US) to import all activity plan data in bulk from external sources to Salesforce. However, if you must manually set up records for activity plans, refer to these steps.

1. From the App Launcher, go to the Life Sciences Commercial app, and select **Provider Activity Goal Measure Products**.
2. Click **New**.
3. Select a provider activity goal measure.
4. Select **Product** or **Life Sciences Marketable Product**, and then select the product that you want to relate to the activity type.
5. If the associated activity plan is of type Weighted territory Goal, enter the product weightage.
6. Save your changes.

Repeat these steps for each activity type tracked in the activity plan. At a time, you can associate a maximum of ten products with an activity type.