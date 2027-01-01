---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3e2ea3dde3f9bd0b99f096a60f2fd7dc4f797a4d27bf25d75d287ec592ae1f
title: Perform Visits with the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_execute_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_execute_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f7839a454f3b4d7ddfe567a4ffe3ee696ad5315adcfbef7190155f32b28281
description: After you reach the account location, start the visit from your mobile app, complete the tasks listed in the action plan, and end the visit.
products:
  - Life Sciences
release: "264"
---
# Perform Visits with the Mobile App

After you reach the account location, start the visit from your mobile app, complete the tasks listed in the action plan, and end the visit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213492e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">To start a visit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">Handled through <code>VisitAccess</code> and <code>VisitorAccess</code> Apex triggers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">To execute a visit task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">
              <ul>
                <li>“Read”, “Edit”, and “View All Records” on Assessment Tasks</li>

                <li>Run Flows</li>

                <li>Other necessary permissions based on the configured task flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">To use Patient Registration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">
              <ul>
                <li>Create on Account</li>

                <li>Read on Visits</li>

                <li>Read on Serialized Product</li>

                <li>Read on Products</li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">To use Order Authorization</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">
              <ul>
                <li>Create on Order</li>

                <li>Edit on Serialized Products</li>

                <li>Edit on Product Items</li>

                <li>Read on Products</li>

                <li>Read on Addresses</li>

                <li>Read on Visits</li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">To end a visit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213492e69 ">
              <ul>
                <li>Handled through <code>VisitAccess</code> and
                  <code>VisitorAccess</code> Apex triggers
                </li>

                <li>“Read” and “View All Records” on Assessment Tasks</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Only the primary visitor can initiate a visit task. For this reason, it is recommended that only primary visitors start and end a visit.

1. Go to the My Visit page on the Intelligent Sales mobile app.
2. Tap the visit to start.
3. Tap **Start Visit**.
    
    You can see the time elapsed for this visit on your screen, in the HH:MM format.
4. To progress through the visit, tap a visit task.
    
    Visit tasks are flows configured by your admin. You must complete all tasks marked as required before you can end the visit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you’re using the order authorization flow, you must add a signature from the visited party before you can complete the order.
5. Once all the required tasks are completed, tap **End Visit**.