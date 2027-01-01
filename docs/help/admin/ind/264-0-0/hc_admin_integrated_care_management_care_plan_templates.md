---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a02a1c53561730539cc62f2b83137e01130dbf2118ae32cb81a80647d9254f5
title: Define Care Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_care_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_care_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 149504290190ceb49330b3d132edb67723c52f26e49eeafcad7cd7e92dbfc0ef
description: Define reusable care plan templates using the definitions you that you set up in your PGI Library. These templates determine the hierarchical structure of the care plans instantiated from them. Your users use these templates when they create care plans to add the problems, goals, and interventions they need.
products:
  - Health
release: "264"
---
# Define Care Plan Templates

Define reusable care plan templates using the definitions you that you set up in your PGI Library. These templates determine the hierarchical structure of the care plans instantiated from them. Your users use these templates when they create care plans to add the problems, goals, and interventions they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

You can add interventions at the goal level, problem level, or directly at the care plan level. Similarly, you can add goals at the problem level or directly at the care plan level. However, you can add problems only at the care plan level.

1. **[Create Care Plan Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_care_plan_templates.htm&release=264.0.0&type=5)**  
    A Care Plan Template record acts as the top-level parent that houses all the problems, goals, and interventions under it.
2. **[Add Problems to a Care Plan Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_problem_templates.htm&release=264.0.0&type=5)**  
    Add problems to a care plan template by creating care plan template problem records. A care plan template problem record references the appropriate care plan template and problem definition or problem goal definition records in it.
3. **[Add Goals Without Problems to a Care Plan Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_goal_templates.htm&release=264.0.0&type=5)**  
    Add goals without problems to a care plan template by creating a care plan template goal record. This care plan template goal record references the appropriate care plan template and goal definition records in it.
4. **[Add Interventions to a Care Plan Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_action_plan_template_assignments.htm&release=264.0.0&type=5)**  
    Add interventions to your care plan template by creating an action plan template assignment record. This record references an action plan template with the required interventions and the problem, goal, or care plan template where they’re required. Make sure you've published the care plan template.