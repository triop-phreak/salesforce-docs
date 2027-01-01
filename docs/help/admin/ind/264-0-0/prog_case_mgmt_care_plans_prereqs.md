---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c16a75964d9735aa93c4e92634d8e1d53ba88c27ce15876a443321efa33337
title: Care Plans Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55633d88278ebe58fc919de5a0b880dc2ea44799205321fabfee50e88ae3825c
description: To enable and tailor care plans in Salesforce, turn on the feature and set up custom page layouts, including specific fields for unique needs. Also, create personalized goal names, define picklist values for care barriers, and add a benefit disbursements component for full tracking.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Care Plans Prerequisites

To enable and tailor care plans in Salesforce, turn on the feature and set up custom page layouts, including specific fields for unique needs. Also, create personalized goal names, define picklist values for care barriers, and add a benefit disbursements component for full tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16768e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16768e61 ">To access care plans objects and settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16768e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16768e61 ">To enable care plans, edit page layouts, and edit Lightning record
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16768e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Enable Care Plans

Turn on the org setting that enables you to create and manage care plans.

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Care Plan Settings**.
2. Turn on Create and manage care plans.

## Set Up Useful Related Lists

Make it easy for intake officers, caseworkers, and other staff members to access the items that they need to work with care plans by adding useful related lists to pages. For example:

- On the Case page layout, add the Care Plans, Case Participant, and Case Programs related lists. The Case Programs related list includes an Enroll Participants button.
- On the Care Plan Template page layout, add the Action Plan Template Assignment, Care Plans, Care Plan Template Goal, and Care Plan Template Benefit related lists.
- On the Care Plan page layout, add Care Plan Details related list.
- On the Account page layout, add the Care Plans related list.

See [Customize page layouts with the enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Set Up Custom Goal Assignment Names

Create personalized, meaningful, and engaging care plans that fit each client's unique needs with custom goals. By creating and entering a custom name for a goal, case managers can track goals specific to a client’s needs.

1. Add the Custom Goal Name field to the Goal Assignment page layout.
2. Add the Custom Goal Name Required field to the Goal Definition page layout. When Custom Goal Name Required is selected, the Custom Goal Name field is required for Goal Assignments associated with this Goal Definition.

## Add Custom Fields for the Care Plan Flow

Build care plans tailored to your needs by adding custom fields to the guided flow that creates them. Create the fields on the Benefit Assignment, Care Plan, or Goal Assignment object.

For example, create a Language field on care plans to capture the language that a client or individual speaks. See [Create Custom Fields.](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note The care plan guided flow reflects customizations to the care plan page layout with these exceptions.

- The Participant field always shows last in the guided flow.
- Start Date always precedes End Date in the guided flow.
- If the page layout includes fields in only one column, the guided flow shows the fields across two columns for optimal use of space.
- Sections in page layouts aren’t included.

## Create Picklist Values for Care Barrier Objects

Care barriers have a Priority and Status. Care plan details have a Detail Type and a Problem Priority. Salesforce doesn’t provide default values for these fields.

Create the picklist values before you start using care barriers. For example:

- For care barrier Priority and care plan detail Problem Priority, create the picklist values High, Medium, and Low.
- For care barrier Status, create the values Proposed, Draft, Active, Completed, and Canceled.
- For care plan detail Detail Type, create the values Based On, Category, Contributor, and Supporting Information.

See [Create custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).

## Add the Benefit Disbursements Lightning Component to Care Plans

The Benefit Disbursements component shows the status of the benefits assigned to a case participant, including the start and end dates for planned and disbursed benefit sessions, or payment amounts for monetary benefits. Make the Benefit Disbursements component available to users on relevant Lightning record pages such as Care Plan and Benefit Assignment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note The easiest way to customize a Lightning record page is to edit an existing page. Before you start this task, create a care plan record in your org, if needed. You can delete it later. When you create the care plan, you also have to create a case with participants. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Care Plans**.
2. Select a care plan record.
3. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_setup_icon.png), and then select **Edit Page**.
4. Select the Tabs component on the page canvas and, in the Tabs properties panel, click **Add Tab**.
5. Click the new tab’s label, and select **Custom**.
6. Enter Benefit Disbursements as the custom label, and then click **Done**.
7. Select **Benefit Disbursements** on the page canvas, and then drag the **Manage Benefit Disbursement** component to it.
8. Save your changes and activate the page.
9. Similarly, add the component to the benefit assignment Lightning record page, if needed.
    
    ![The Benefit Disbursements tab on the Care Plan record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_benefit_disbursements_component.png)