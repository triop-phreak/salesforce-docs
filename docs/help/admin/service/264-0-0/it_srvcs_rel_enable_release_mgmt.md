---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2d8ffcef4330ebc806a711dde8bdb69b4102c66a15370a42bd3b5037596027c
title: Configure Release Management for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rel_enable_release_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_enable_release_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc9c7e98a4d1333db79e2c412721c9638037327e6898ffced3a651d3eb09962
description: Enable the required settings for Release Management and configure additional features to work seamlessly with it.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Release Management for IT Services

Enable the required settings for Release Management and configure additional features to work seamlessly with it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60519e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60519e73 ">To set up releases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60519e73 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_tip.png)

Tip To track your progress, select the checkbox next to each setup task after you complete it.

1. From Setup, in the Quick Find box, find and select Salesforce Go.
2. In the search box, find and select Release Management.
3. Click **Get Started**.
4. Turn on Release Management.
    1. In the Turn on Release Management section, click **Turn On**.
    2. Click **Confirm**.
5. To customize the page layout for releases, in the Add Components, Fields, and Actions to Lightning Record Pages section, click **Manage**.
    
    See [Customize the Release Page Layout and Record Page for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_page_layout.htm&release=264.0.0&type=5 "Customize the release page layout and configure the record page to capture key details for Release Management. Add required fields, related lists, and the action plan component to track dependencies and align processes with your business needs.").
6. To assign permission sets to release fulfillers and managers, in the Manage User Access section, click **Manage**.
    
    See [Release Management Permissions for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_perm_sets.htm&release=264.0.0&type=5 "Assign the necessary permission sets or permission set groups to users, based on their roles and responsibilities in your IT service team.").
7. To define custom fields and picklist values for release records, in the Manage Types of IT Releases section, click **Go to Setup**.
    
    See [Customize the Release Page Layout and Record Page for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_page_layout.htm&release=264.0.0&type=5 "Customize the release page layout and configure the record page to capture key details for Release Management. Add required fields, related lists, and the action plan component to track dependencies and align processes with your business needs.").
8. To configure the release approval process, in the Set Up Release Approval Process section, click **Go to Setup**.
    
    See [Design Advanced Approvals](https://help.salesforce.com/s/articleView?id=ind.qocal_design_advanced_approvals.htm&type=5&language=en_US).
9. Set up optional features, including release templates, notifications, and event types.
    
    - Define release templates to manage the stages of the release lifecycle and associated tasks. See [Stage Management for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_stage_mgmt.htm&release=264.0.0&type=5 "Experience enhanced control with IT Service's stage management and guided transitions, orchestrating a clear journey for incidents, problems, change requests, and releases. You can define the stages and steps or tasks for each record, capturing the unique nuances of every process. This ensures that every incident, problem, change, and release follows a standardized workflow from start to finish.").
    - Configure release notifications to deliver IT service release updates through your preferred communication channels. See [Notifications for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notifications.htm&release=264.0.0&type=5 "Keep IT teams and employees informed with timely notifications across their preferred communication channels. Admins define message content, timing, recipients, and delivery channels for standard and custom objects, including their related records.").
    - Set up predefined release event types on the IT Service Calendar to schedule and track releases more effectively. See [IT Service Calendar](https://help.salesforce.com/s/articleView?id=service.it_srvcs_calendar.htm&release=264.0.0&type=5 "Manage IT change requests, releases, business moratoriums, maintenance windows, and holidays in a single, color-coded calendar. The IT Service Calendar automatically creates events for new change requests and releases to help teams plan efficiently and avoid scheduling conflicts.").
    - Turn on default field validations to maintain data accuracy throughout the release lifecycle.
        
        Default field validations help prevent common errors during record creation and updates. These fields are validated and must meet the required input rules.
        
         
        | Validation Group | Fields with Default Validations |
        | --- | --- |
        | Planned dates | Planned Start Date, Planned End Date |
        | Actual dates | Actual Start Date, Actual End Date |
        | Deployment | Deployment Date |
        | Required fields | Name, Status, Type, Priority, Release Owner |