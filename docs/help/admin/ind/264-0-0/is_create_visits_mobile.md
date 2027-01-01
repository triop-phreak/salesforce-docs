---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b16ce794ec015100103646f179b5a776e80867ba65fdc2a5547f293999e1fae
title: Schedule Visits on the Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_create_visits_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_create_visits_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7cb3e18e6e980ee4b43f95e1d75c2bcb7ba2f7b205199f5ba663d62a4e52791
description: Schedule a surgical case visit while you’re on the road from the My Visits page of the mobile app.
products:
  - Life Sciences
release: "264"
---
# Schedule Visits on the Go

Schedule a surgical case visit while you’re on the road from the My Visits page of the mobile app.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147267e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">To create visits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">
              <p>“Create” on Visits</p>
              <p>“Create” on Visitors</p>
              <p>“Create” on Visited
                Parties</p>
              <p>“Create” on Action Plans</p>
              <p>“Create” on Assessment
                Tasks</p>
              <p>“Read” on Accounts</p>
              <p>“Read” on Locations</p>
              <p>“Read” on
                Contacts</p>
              <p>“Read” on Products</p>
              <p>“Read” on Work Types</p>
              <p>“Read” and
                "View All Records" on Action Plan Templates</p>
              <p>"View All Records" on Product
                Fulfilment Locations</p>
              <p>Run Flows</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">To edit visits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">
              <p>“Edit” on Visits</p>
              <p>“Edit” on Visitors</p>
              <p>“Edit” on Visited Parties</p>
              <p>“Edit” on Action Plans</p>
              <p>“Edit” on Assessment Tasks</p>
              <p>“Read” on Accounts</p>
              <p>“Read” on Contacts</p>
              <p>“Read” on Products</p>
              <p>“Read” on Work Types</p>
              <p>“Read” on Action Plan Templates</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">To add users as visitors</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147267e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Before you create a visit, make sure that a matching record exists in the Product Fulfillment Location object. This record must have the same combination of responsible user, product, account, account location, and inventory location as your visit.

1. On the mobile app, tap **+** on the My Visits page.
2. Select a visit location from Locations.
3. Select a start time and an end time.
4. For Visit Type, select the work type that your admin set up for surgical case visits.
5. Select a priority for the visit and click **Next**.
6. Select a primary visitor from User.
    
    To add a secondary visitor, click **Add Visitor** and select the right person.
7. Select an account.
8. Select the primary visited party and click **Next**.
    
    To add more visited parties, click **Add Person to Visit**.
9. Select a product, enter the quantity you need, and click **Next**.
    
    To add more products, click **Add Product**. Or if you don’t want any products, click the **Delete** icon.
10. Select an action plan template and save your visit.
    
    An action plan template determines what tasks are required for the visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If Visit Calendar is enabled in your org and you have access to it, you can view your visit on your Salesforce calendar.