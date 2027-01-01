---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f20a79f4ddc993a432c228abd535ee3518d3736798e66130e3c21c95667c938a
title: Schedule Planned Cycle Counts for Inventories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_create_cc_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_create_cc_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ed9fe3a2b4a6a19d9d47c52880f2c8133d8b6951abfc3e7077c04b387ce3673
description: As part of sales ops, you’re responsible for scheduling regular cycle counts for inventories. These cycle counts help reduce discrepancies between your records and actual inventory numbers, which in turn reduces product write-off costs and makes sure your reps have fewer surprises during their visits.
products:
  - Life Sciences
release: "264"
---
# Schedule Planned Cycle Counts for Inventories

As part of sales ops, you’re responsible for scheduling regular cycle counts for inventories. These cycle counts help reduce discrepancies between your records and actual inventory numbers, which in turn reduces product write-off costs and makes sure your reps have fewer surprises during their visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions
                with Health Cloud or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:49.53105560340701%">
          <col style="width:50.468944396592974%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113842e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113842e69 ">To create visits for cycle counts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113842e69 ">
              <p>“Create” on Action Plans</p>
              <p>“Create” on Visits</p>
              <p>“Create” on Visitors</p>
              <p>“Read” on Action Plan Templates</p>
              <p>“Read” on Assesssment Indicator Definitions</p>
              <p>“Read” on Locations</p>
              <p>“Read” on Products</p>
              <p>“Read” on Work Types</p>
              <p>“Read” and "Create" on Generic Visit Tasks</p>
              <p>“Read” and "Create" on Generic Visit Task Contexts</p>
              <p>“Read” and "Create" on Generic Visit Task Context Relations</p>
              <p>“Read” and "Create" on Generic Visit Key Performance Indicators</p>
              <p>Run Flows</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113842e69 ">To edit visits for cycle counts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113842e69 ">
              <p>“Edit” on Action Plans</p>
              <p>“Edit” on Visits</p>
              <p>“Edit” on Visitors</p>
              <p>“Read” on Action Plan Templates</p>
              <p>“Read” on Assesssment Indicator Definitions</p>
              <p>“Read” on Locations</p>
              <p>“Read” on Products</p>
              <p>“Read” on Work Types</p>
              <p>"Read" and “Edit” on Generic Visit Tasks</p>
              <p>"Read" and “Edit” on Generic Visit Task Contexts</p>
              <p>"Read" and “Edit” on Generic Visit Task Context Relations</p>
              <p>"Read" and “Edit” on Generic Visit Key Performance Indicators</p>
              <p>Run Flows</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Before you schedule a cycle count visit, make sure that a matching record exists in the Product Fulfillment Location object. This record must have the same combination of responsible user, product, and inventory location you plan to include for the count.

1. From the Intelligent Sales home page, click **New Visit**.
2. In the **Select Visit Type** picklist, select the work type your admin set up for cycle count visits and click **Next**.
    
    When scheduling a blind cycle count, use the work type configured for blind cycle counts. If you don’t have one, ask your admin to create one.
3. Select a start time, an end time, and a priority for the counts.
4. Select the inventory’s sales rep as the primary visitor from User.
    
    To add a secondary visitor to assist in the count, click **Add Visitor** and select the right person.
5. Select an action plan template for the count and click **Next**.
    
    An action plan template determines what tasks are required for the count.
6. Select the inventory locations for your counts and click **Next**.
7. Select the products to be counted at the selected locations and click **Next**.
    
    If the Action Plan Template Available column doesn’t have a tick mark for a product, then that product isn’t configured for the action plan you selected.
8. After reviewing details on the screen, click **Done**.
    
    And that’s it! Based on the number of locations you selected, one or more visits are now scheduled for cycle counts.