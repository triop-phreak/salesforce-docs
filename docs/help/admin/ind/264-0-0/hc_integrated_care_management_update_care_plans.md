---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c8eaeb631ad2f62aa0711d14eab5d01cd661753a9ff29564cafcd99cb7b2c37
title: Update Care Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_update_care_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_update_care_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b47bb1939d32a9dc9c4052f6f258a6a60288527461c924d63b1e098cb7d5cf0
description: Update existing care plans by adding new problems, goals, and interventions using Discovery Framework-based internal assessments, MCG assessments, and predefined care plan templates. You can maintain a single, comprehensive care plan for a patient, instead of creating a new care plan every time you want to update the components. This makes it easier to manage patient care.
products:
  - Health
release: "264"
---
# Update Care Plans

Update existing care plans by adding new problems, goals, and interventions using Discovery Framework-based internal assessments, MCG assessments, and predefined care plan templates. You can maintain a single, comprehensive care plan for a patient, instead of creating a new care plan every time you want to update the components. This makes it easier to manage patient care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136793e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d136793e66 ">To use an assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136793e66 ">Read and View All Records permission on Discovery Framework objects</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136793e66 ">Industries Assessment permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d136793e66 ">To update a care plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136793e66 ">Create permission on Care Plan and Case</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136793e66 ">Read, Edit, and View All Records permissions on Care Plan Templates, Care Plan
              Template Problem, Care Plan Template Goal, Problem Definition, Goal Definition,
              Problem Goal Definition, Action Plan Template</td>

          </tr>
        </tbody>
      </table>

Before you start, create at least one care plan and complete at least one assessment.

1. On the care plan interface, navigate to the care plan you want to update and click the dropdown button.
2. Click **Update Care Plan**.
    
    ![Update care plan action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/update_care_plan.png)
3. Select **Assessments** or **Care Plan Templates** as the method for updating the care plan.
4. If you selected Assessments, specify the assessment type you want to search for. From the **Search Assessments In** dropdown, select **Internal Assessments** to search Discovery Framework-based internal assessments configured in Salesforce. To search for external assessments based on MCG guidelines, select **MCG Assessments**.
5. Select at least one completed assessment or up to four care plan templates.
6. Click **Next**.
7. Enter a name for the care plan.
8. Select the start date and end date.
9. Compare the recommended problems, goals, and interventions based on the assessments you selected to the current problems, goals, and interventions in the care plan.
10. From the recommendations, select the problems, goals, and interventions you want to add to the care plan.
    
    The recommendations that you select are seamlessly merged into the existing care plan hierarchy.
11. Save your changes.