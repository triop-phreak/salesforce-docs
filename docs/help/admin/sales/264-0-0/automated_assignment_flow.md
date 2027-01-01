---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b81e8abe52ff52774e144075a84d1d9a29069cfd604d948a3e5113791ee5209b
title: Assign Users to Enablement Programs with a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/automated_assignment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.automated_assignment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dd60d12011f528e9b419c91cd3d09f0d8dfaf5fa67201d99297ab2fc9e2ce2b
description: Create a flow that assigns users to an Enablement program when they satisfy certain criteria.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Assign Users to Enablement Programs with a Flow

Create a flow that assigns users to an Enablement program when they satisfy certain criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4056e100">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e100 ">To create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e100 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e100 ">To assign or unassign programs:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4056e100 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Lite
                Programs</p>
            </td>
          </tr>
        </tbody>
      </table>

Ensure that users have the required permission for taking the type of program you’re assigning. Otherwise, the assignment fails.

1. Create a flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **New Flow**.
    3. Select the flow type you want to use. We recommend Record-Triggered Flow.
    4. Click **Create**.
2. To query for a Program ID, add a Get Records element.
    1. In Flow Builder, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/resources-global/_corporate/images/flow_plus_icon.png) to add an element.
    2. In the Add Element panel, search for Get Records and select it.
    3. In the new element panel, enter a label, API name, and description.
    4. For the Object field, search for Enablement Program and select it.
    5. Complete the remaining fields.
    6. Save your changes.
3. To assign the program, add an Action element to the flow.
    1. After the Get Records element, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/resources-global/_corporate/images/flow_plus_icon.png) to add another element.
    2. Click **Action**.
    3. Search for Assign Enablement Program and select it.
    4. For Assignee ID, select **$User** and then **Id**. The expected final value is {!User.Id}.
    5. For Notification User ID, enter a formula for the user who you want to notify when the assignment is complete, such as an Enablement admin or a manager.
    6. For Program ID, select **Enablement Program** from the Get Records action you created, and then click **ID**. The expected final value is {!GetRecordsElementAPIName.Id}, where GetRecordsElementAPIName is the API name you entered for the Get Records element.
    7. For Start Date, select **$Flow** and then **CurrentDate**. The expected final value is {!$Flow.CurrentDate}.
        
        If you enter a hard-coded date, the date ends up in the past, causing the assignment to fail. Use a formula to set a date in the future.
    8. Click **Done**.
4. Save and activate the flow.
    1. Click **Save**.
    2. Enter a flow name, API name, and an optional description.
    3. Click **Done**.
    4. In Flow Builder, click **Activate**.

The assignEnablementProgram invocable action counts against your org’s [Bulk API 2.0 limits](https://developer.salesforce.com/docs/atlas.en-us.242.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm). To help avoid these limits, we recommend that you bulkify your request.

#### See Also

- [Considerations and Limitations for Enrolling Users in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_assignments_guidelines.htm&release=264.0.0&type=5 "When you assign users to an Enablement program, certain factors can determine how assignments behave, such as permissions, assignment and selection limits, filters, and the user’s time zone. These factors can also affect users who self-enroll in programs.")
- [Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5 "Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.")
- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)
- [Flow Bulkification in Transactions](https://help.salesforce.com/articleView?id=platform.flow_concepts_bulkification.htm&language=en_US)
- [_Actions Developer Guide_: Assign Enablement Program](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_assign_enablement_program.htm)