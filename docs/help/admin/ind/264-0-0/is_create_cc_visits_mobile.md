---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bf377209baece6496e6ef43fe641d0c8634df2f41c4cc99efedf7e862d612bf
title: Schedule Ad Hoc Cycle Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_create_cc_visits_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_create_cc_visits_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 758f6af23ec86d9afcb13c077408dfab31b0445d62da6f82d5a93ec044d787e2
description: When you have a high value visit coming up, you typically want to verify that inventory’s accurate. But if don't have the time to wait until the next planned cycle count comes around, you can always schedule ad hoc cycle counts from the Cycle Counts page on the mobile app.
products:
  - Life Sciences
release: "264"
---
# Schedule Ad Hoc Cycle Counts

When you have a high value visit coming up, you typically want to verify that inventory’s accurate. But if don't have the time to wait until the next planned cycle count comes around, you can always schedule ad hoc cycle counts from the Cycle Counts page on the mobile app.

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
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233353e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233353e66 ">To create visits for cycle counts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233353e66 ">
              <ul>
                <li>“Create” on Visits</li>

                <li>“Create” on Visitors</li>

                <li>“Create” on Action Plans</li>

                <li>“Read” on Locations</li>

                <li>“Read” on Products</li>

                <li>“Read” on Work Types</li>

                <li>“Read” on Action Plan Templates</li>

                <li>“Read” and “Create" on Generic Visit Tasks</li>

                <li>“Read” and “Create" on Generic Visit Task Contexts</li>

                <li>“Read” and “Create" on Generic Visit Task Context Relations</li>

                <li>“Read” and “Create" on Generic Visit Key Performance Indicators</li>

                <li>“Read” on Assessment Indicator Definitions</li>

                <li>Run Flows</li>

                <li>Manage Users</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233353e66 ">To edit visits for cycle counts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233353e66 ">
              <ul>
                <li>“Edit” on Visits</li>

                <li>“Edit” on Visitors</li>

                <li>“Edit” on Action Plans</li>

                <li>“Read” on Locations</li>

                <li>“Read” on Products</li>

                <li>“Read” on Work Types</li>

                <li>“Read” on Action Plan Templates</li>

                <li>“Read” and “Edit" on Generic Visit Tasks</li>

                <li>“Read” and “Edit" on Generic Visit Task Contexts</li>

                <li>“Read” and “Edit" on Generic Visit Task Context Relations</li>

                <li>“Read” and “Edit" on Generic Visit Key Performance Indicators</li>

                <li>“Read” on Assessment Indicator Definitions</li>

                <li>Manage Users</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- Before you schedule a cycle count visit, make sure that a matching record exists in the Product Fulfillment Location object. This record must have the same combination of responsible user, product, and inventory location as your count.
- Make sure that your org has at least one work type configured for cycle counts. Work types are automatically selected when you schedule a cycle count from your mobile device. If your org has multiple work types for cycle counts, then a work type that’s configured for blind cycle counts is selected.

1. On the mobile app, tap **+** on the Cycle Counts page.
2. Select an action plan template for the count and tap **Next**.
    
    An action plan template determines what tasks are required for the count.
3. Select a location and tap **Next**.
4. Select the products to count at that location and tap **Done**.
    
    A new visit is created for your ad hoc cycle count. The date and time is automatically set to when you created the count from your mobile device.