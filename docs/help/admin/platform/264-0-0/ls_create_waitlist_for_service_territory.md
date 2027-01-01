---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b1e3b3229c4a11e8fb4a6bac19a9c020289e7bfa1123e01b433e9bb89ce36c
title: Create Waitlists for a Service Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_waitlist_for_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_waitlist_for_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 706766d5dfb0a70e75841f18f43472a397a91c399fe31ac70e6a81e32471f605
description: Greeters can route drop-in customers to the appropriate service resources by using waitlists.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Waitlists for a Service Territory

Greeters can route drop-in customers to the appropriate service resources by using waitlists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38872e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38872e66 ">To view and create waitlists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38872e66 ">
              <ul>
                <li>Read, Edit, and Create on Waitlist and Appointment Category</li>

                <li>Read on Service Resource, Service Territory, Work Type, and Work Type Group</li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Waitlists tab, click **New**.
2. Enter a name and description for the waitlist.
3. Select a service territory.
4. In the Select Work Types for Waitlist page, from the Available Work Types list, move the work types to assign to the waitlist by clicking ![Move selected options to the Selected list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_move_right_icon.jpg).
    
    The Available Work Types list shows only the work types that are associated with the selected service territory. You can only select the work types that are related to an appointment category with the Drop In option selected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note A work type can be associated with only one waitlist.
5. In the Select Service Resources for Waitlist page, from the Available Service Resources list, select the service resources to assign to the waitlist by clicking ![Move selected options to the Selected list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_move_right_icon.jpg).
    
    The Available Service Resources list shows only the resources who have the selected service territory as their primary service territory.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If Skill and Skill Level Matching is enabled, the Available list only shows the service resources who match the skill requirement of the selected work type. If the selected work type has skill levels defined for each skill, Salesforce Scheduler shows only the resources who match both the required skills and its skill levels.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note A service resource can be associated with only one waitlist
6. Save your changes.

#### See Also

- [Create Work Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_work_types.htm&release=264.0.0&type=5 "Work types are templates that are included in a work type group —appointment topic— and service territory —branch location, saving you time and making standardizing your appointment scheduling easier. You can set parameters such as the default appointment duration, buffers before and after your appointment, and the appointment availability horizon.")