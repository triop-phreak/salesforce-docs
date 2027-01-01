---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cdea3df636ed1c1ab1e474b4335052b9c7133542c5a643642c391cb88e4024f
title: Dynamic Assessments Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_dynamic_assessments_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78b7a337308eed02c82521e961a1ac2e663930e436e2a04547b4867d17b3014f
description: To set up Dynamic Assessments, start by completing the prerequisites.
products:
  - Public Sector
release: "264"
---
# Dynamic Assessments Prerequisites

To set up Dynamic Assessments, start by completing the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79280e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To access the Omni Assessment Task object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">Dynamic Assessment Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To access the Care Plan object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">Care Plans Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">To edit Lightning pages in Lightning App Builder: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79280e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Turn on Discovery Framework

Discovery Framework, the data model for efficiently collecting and managing Omniscript form data, is the foundation of Dynamic Assessments. Turn on Discovery Framework so that you can set up Dynamic Assessments.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Assessments, select **General Settings**.
2. Turn on Discovery Framework.

## Assign Permissions

Assign permissions for Dynamic Assessments.

1. Assign these permission sets to anyone who sets up Dynamic Assessments.
    - Action Plans
    - Dynamic Assessment Access
    - Industries Assessment
    - OmniStudio Admin
2. Assign these permission sets to users who conduct Dynamic Assessments.
    - Dynamic Assessment Access
    - Industries Assessment
    - Action Plans
    - OmniStudio User
    - For Dynamic Assessments involving regulatory compliance, Public Sector Access
    - For onsite Dynamic Assessments, Industries Visit

See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Set Field-Level Security for Dynamic Assessments

Update field-level security for Assessment and Assessment Question Response objects so that users can take assessments.

1. From Setup, in Object Manager, select **Assessment**.
2. Click **Fields & Relationships**.
3. Select the **Account** field, and then click **Set Field-Level Security**.
4. For all applicable user profiles, such as Standard User, select **Visible**, and then save your changes.
5. Similarly, set field-level security for **Case** and **Response Context** fields on the Assessment object.
6. Repeat these steps for the specified fields on the Assessment Question Response object:
    - Compliance Status
    - Decimal Response Value
    - Integer Response Value
    - Response Text
    - Response Type
    - Response Value
    - Response Value Score

## Add the Assessment List Component to Lightning Pages

The Assessment List component shows the omni assessment tasks to complete for a Dynamic Assessment. Add it to the Lightning page for the object you’re using with Dynamic Assessments. For example, add it to business license applications, individual applications, care plans, public complaints, funding award requirements, custody items, or visits.

For a complete list of supported objects, see [Dynamic Assessments in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&release=264.0.0&type=5 "Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations.").

Here’s how to add the Assessment List component to the care plan page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The easiest way to customize a Lightning record page is to edit an existing page. Before starting this task, if necessary, create a record for the relevant object, such as Care Plan. You can delete the record later if desired. For other ways to create a Lightning record page, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

1. From Setup, in Object Manager, select **Care Plan**.
2. Under Lightning Record Pages, select **Care Plan Record Page**.
3. For Lightning Page Detail, click **Edit**.
4. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
5. Select the new tab element and, for Tab Label, select **Assessments**.
6. Click **Done**.
7. Select the **Assessments** tab on the page canvas and drag **Assessment List** from the Components list to the Assessments tab.
8. Save your changes and activate the page.

## Add the Action Plan List Component to Lightning Pages

Inspectors, investigators, caseworkers, and other staff members conduct Dynamic Assessments by completing omni assessment tasks in action plans. Add the Action Plan List component to the Lightning page of the object you’re using with Dynamic Assessments so that you can create action plans from specific records. For example, add the component to business license applications, individual applications, application form evaluations, care plans, public complaints, funding award requirements, custody items, or visits. Here’s how to add the Action Plan List component to the care plans page.

1. From Setup, in Object Manager, select **Care Plan**.
2. Under Lightning Record Pages, select **Care Plan Record Page**.
3. For Lightning Page Detail, click **Edit**.
4. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
5. Select the new tab element and, for Tab Label, select **Action Plans**.
6. Click **Done**.
7. Select the **Action Plans** tab on the page canvas and drag **Action Plan List** from the Components list to the Action Plans tab.
8. Save your changes and activate the page.

## Add the Omni Process Assessment Component to the Omni Assessment Task Lightning Page

Show assessments on omni assessment task Lightning record pages so that you can see the assessments that are related to a specific task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note If necessary, before starting this task, create an omni assessment task record. You can delete it later if desired.

1. In Object Manager, select **Omni Assessment Task**.
2. Under Lightning Record Pages, select **Omni Assessment Task Record Page**.
3. For Lightning Page Detail, click **Edit**.
4. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
5. Select the new tab element and, for Tab Label, select **Assessments**.
6. Click **Done**.
7. Select the **Assessments** tab on the page canvas and drag **Omni Process Assessment** from the Components list to the tab.
8. Save your changes and activate the page.

## Configure Inspections

If you’re using Dynamic Assessments to conduct inspections for regulatory compliance, set up inspections.

1. [Complete the inspections prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_inspections_prerequisites.htm&release=264.0.0&type=5 "Before you set up inspections in Public Sector, complete the prerequisites.").
2. [Create regulatory codes](https://help.salesforce.com/s/articleView?id=ind.psc_create_a_regulatory_code.htm&release=264.0.0&type=5 "Define regulatory codes, or sets of rules that are required to ensure safety and quality for the issuance of certain licenses and permits, in Public Sector.").
3. [Create action plan templates for inspection visits](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_associate_at_st_apt.htm&release=264.0.0&type=5 "Create a template that includes all of the tasks required for a specific type of inspection in Public Sector. Use the template to create an action plan of that type for a specific inspection visit.").
4. [Create inspection types](https://help.salesforce.com/s/articleView?id=ind.psc_create_inspection_type.htm&release=264.0.0&type=5 "Represent the various types of inspections required to issue licenses and permits.") and [violation types](https://help.salesforce.com/s/articleView?id=ind.psc_create_violation_type.htm&release=264.0.0&type=5 "Represent the various types of violations recorded during inspections for license and permit applications.").
5. Add the Regulatory Code Uses and Violation Type Uses related lists to the Assessment Question Version page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Configure Visits

If your users will conduct Dynamic Assessments with onsite visits, set up visits.

1. [Add an action to create visits from application record pages](https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_create_visit_quickaction.htm&release=264.0.0&type=5 "Add the Create Visit button to business and individual license application pages to easily create a visit for an inspection.").
2. [Customize the Visit Lightning record page](https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_create_visit_record_page.htm&release=264.0.0&type=5 "Help inspectors, compliance officers, and caseworkers conduct efficient visits with a custom Lightning record page that includes essential actions, important details, and useful tabs and related lists.").
3. (Optional) [Create a mobile Signature Task Lightning record page](https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_create_signature_record_page.htm&release=264.0.0&type=5 "Create a Signature Task record page for inspectors to use to capture a signature on a mobile device at the end of an inspection visit.").

## (Optional) Set Up Hierarchical View

Give inspectors, caseworkers, and other Dynamic Assessment users quick access to records that relate to the object that’s the focus of the Dynamic Assessment. Hierarchical View is a Lightning web component that provides a structured, cascading view of related lists so that you don’t have to navigate through successive tabs and related records. For example, set up the Hierarchical View component on business license applications or public complaints to see related visits, code violations, and enforcement actions.

See [Give Reviewers a Unified View of a Business or Applicant’s Records](https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_setup_unified_view.htm&release=264.0.0&type=5 "Give users a complete view into the records that are related to a license or permit application, a public complaint, or an account by using the Hierarchical View component.").