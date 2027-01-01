---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f92315400fae297b84e7dc374e109b7a43a93a238d2643a7c6b961425dc4b4a
title: Backport the Expand All Button in the Care Plan Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_backport_expand_all_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_backport_expand_all_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e890b301d8f9aa57f3fd53ec5f2670a361db400038c445fe5eca576d44e2db4
description: Care managers can click the Expand All button to instantly display a care plan's entire hierarchy including the problems, goals, interventions and their underlying elements. However, if you want care managers to expand and display specific care plan elements as needed, configure the flexcards with the correct integration procedures.
products:
  - Health
release: "264"
---
# Backport the Expand All Button in the Care Plan Component

Care managers can click the Expand All button to instantly display a care plan's entire hierarchy including the problems, goals, interventions and their underlying elements. However, if you want care managers to expand and display specific care plan elements as needed, configure the flexcards with the correct integration procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179134e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179134e66 ">To update flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179134e66 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

To enable users to expand care barriers in a care plan, follow the steps below.

1. From the App Launcher, find and select **OmniStudio FlexCards**.
2. Open and clone the flexcard for the care plan element you want users to expand.
    1. To enable users to expand conditions, clone the IndustriesHCHealthConditionView flexcard.
    2. To enable users to expand goals, clone the IndustriesHCCarePlanGoalAssignmentView flexcard.
    3. To enable users to expand care barriers, clone the IndustriesHCCareBarrierView flexcard.
3. Open the cloned flexcard and on the right panel, click **Setup**.
4. In the Data Source section, select **Integration Procedures** as the data source type.
5. In the Name field, enter the name of the integration procedure from which you want to source the care plan data.
    1. For conditions, enter GoalAssignmentsActionPlans\_UnderHealthConditions.
    2. For goals, enter GoalsNested\_ActionPlans.
    3. For care barriers, enter GoalAssignmentsActionPlans\_UnderCareBarrier.
6. If you're backporting the expand all button for care barriers, navigate to the Input Map section.
7. Add a new careBarrierId key with the value {Id}.
8. Save your work.