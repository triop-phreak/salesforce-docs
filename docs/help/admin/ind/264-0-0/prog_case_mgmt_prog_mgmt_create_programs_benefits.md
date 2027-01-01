---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2bdc21381caa13b607c031f0dbb979ff69460fa1ff9525e04ad0424197d98c
title: Create Programs, Benefit Types, and Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_create_programs_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_create_programs_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46b753b12b69f4a6f7788998289439f11bca241e6fadf09e5155497c9328f678
description: Create programs for the initiatives that your organization offers and benefits for the activities or services that are part of your programs. To categorize and report on the benefits used across programs, use benefit types and units of measure.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create Programs, Benefit Types, and Benefits

Create programs for the initiatives that your organization offers and benefits for the activities or services that are part of your programs. To categorize and report on the benefits used across programs, use benefit types and units of measure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, Public Sector Solutions, and Net Zero Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14589e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e61 ">To define programs, benefits, and goals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e61 ">To define programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e61 ">
              <p>Net Zero Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Programs

To represent an initiative offered by your agency or organization, create a program. For example, create programs for school fundraisers or for housing assistance, job training services, tutoring and mentoring, refugee settlement, or to provide child welfare support.

1. In the Program Management app, from the app navigation menu, select **Programs**.
2. Click **New**.
3. Enter a name for the program.
4. Select **Active** as the status.
5. Select the start date.
6. If needed, enter an end date, summary, or additional context.
7. Save your changes.

## Create Benefit Types and Units of Measure

Create the benefit types that you want to use with your benefits. Use benefit types and units of measure in reports that quantify how you deliver benefits across programs. For example, consider an organization that provides meals across early childhood, food insecurity, and physical health programs. Create a benefit type for Distribution and a unit of measure named Meal to report on the number of meals that you provide across these programs. If the organization distributes other items, such as hygiene kits or school supplies, they can use the same Distribution benefit type with the benefits that have different units, such as kits or backpacks.

1. From the App Launcher, find and select **Units of Measure**.
2. Click **New**.
3. Enter a name for the unit of measure.
    
    Common units of measure are hours, percentage, or number of people.
4. In Unit Code, enter an abbreviation for the unit of measure.
5. If needed, enter a description or select a type.
6. Save your work and create other units of measure as needed for your programs.
7. From the Program Management app navigation menu, select **Benefit Types**.
8. Click **New**.
9. Enter a name for the benefit type.
10. Select **Program Management** as the process type.
11. Select a type and a unit of measure.
12. If needed, enter a description.
13. Save your changes.

## Create Benefits

To represent the activities or services that the program offers, add benefits to a program. The benefits related to a job training program, for example, a group resume writing workshop and a one-on-one interviewing skills session.

1. From the Program Management app navigation menu, select **Benefits**.
2. Click **New**.
3. Enter a name for the benefit.
4. Search for and select a benefit type.
5. Select **Active**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_important.png)
    
    Important Benefits must be active to relate them to benefit assignments, participants, and goals. They must also be active to be available to be used with care plans that aren't created from a template.
6. Search for and select a program, or create and select one.
7. Enter an enrollment count.
8. If needed, specify other details for the benefit, such as the date range, minimum and maximum benefit amounts, and a related goal definition.
9. Save your changes.

#### See Also

- [Create Goal Definitions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_goals.htm&release=264.0.0&type=5 "Define the milestones and the expected results that you want someone to achieve through care plans, programs, and benefits.")