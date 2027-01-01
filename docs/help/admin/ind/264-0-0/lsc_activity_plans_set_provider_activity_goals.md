---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0381f96c345fc06d252cac19f030917859b4d8bacb1b985fa23d577b7e6ab906
title: Set Goals for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_set_provider_activity_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_set_provider_activity_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f070baab5f357fb3973ddbfe7d9a5e527a9211b3d5a66b8943e6f3669ae0dee
description: Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.
products:
  - Life Sciences
release: "264"
---
# Set Goals for Activity Plans

Associate an activity plan with individual healthcare accounts and set their high-level performance goals. Define the required targets by breaking down the overall goal into product-specific and non-product-related activities. Establish a baseline to track and populate goal attainment as sales representatives complete their interactions and activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170759e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170759e64 ">To set goals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170759e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US) to import all activity plan data in bulk from external sources to Salesforce. However, if you must manually set up records for activity plans, refer to these steps.

1. From the App Launcher, go to the Life Sciences Commercial app, and select **Provider Activity Goals**.
2. Click **New**.
3. Select the activity plan and the account of the healthcare professional.
4. For Overall Goal, enter the total target number of all activities associated with the account.
    
    Leave the fields in the Overall Attainment section blank. They’re automatically populated when the sales representative schedules, performs, or completes the activities.
5. Under Product Level Attainment, for Product Level Goal, enter the target number of activities that the sales representative must attain for products associated with the account.
    
    Leave the fields in the Product Level Attainment section blank because they’re automatically populated when the sales representative schedules, performs, or completes the activities.
6. Under Non Product Level Attainment, for Non Product Level Goal, enter the target number of non-product activities that the sales representative must attain.
    
    Leave the fields in the Non Product Level Attainment section blank. They’re automatically populated when the sales representative schedules, performs, or completes the activities.
7. Save your changes.

Repeat these steps for each account associated with the activity plan.