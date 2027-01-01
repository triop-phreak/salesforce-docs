---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 817b512e36c71e6386944f3c0a3e46ef215e59e22708ac3ea265084b1417f62c
title: Assign Permissions to Sales Team Members for Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_permissions_sales_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_permissions_sales_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d92eef42c2dcd56730bdcf4a4a75d5a3fb580640cc6ed7ab16591742029378a7
description: Assign sales team members the permissions that they require to generate and work with revenue schedules for media opportunities.
products:
  - Media
release: "264"
---
# Assign Permissions to Sales Team Members for Revenue Schedules for Media

Assign sales team members the permissions that they require to generate and work with revenue schedules for media opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36267e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36267e63 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36267e63 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Media planners and sales reps who are assigned the Standard User profile or a clone of the Standard User profile by default have access to Salesforce Platform objects such as Lead, Opportunity, Accounts, and Contacts. Here's the list of permission that sales team members who are assigned a custom profile require to generate and manage revenue schedules:

- Edit access on Product and Opportunity objects to create and manage schedules for opportunities.
- Use Team Reassignment Wizards system permission to manage members of an opportunity team.
- Run Flows system permission to execute the flows that generate revenue schedules.
- Media Cloud Runtime permission set to create and manage records for revenue schedules that are provided with the Media Cloud data model.

1. Assign object access and system permissions to sales team members using a custom permission set.
    
    See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).
2. Assign the Media Cloud Runtime permission set to sales team members.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).