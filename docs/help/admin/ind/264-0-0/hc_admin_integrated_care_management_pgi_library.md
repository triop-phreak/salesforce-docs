---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70525d6a2abc2707edb9bd2bf3a4e85c5838e12659914333d0c2d978b46e1a81
title: Define a Problem Goal Intervention Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_pgi_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_pgi_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1f14add7be58b36499fa822c9c9ad4149dd9b222f9812f873f933e61481c8b
description: Setting up a reusable Problem Goal Intervention (PGI) library helps you reduce the number of duplicate records in your org and maintain a greater level of data consistency across similar records. A PGI library consists of problem definitions, goal definitions, and action plan templates. Definitions in this library are used in care plan templates and are instantiated to their corresponding care plan components when users use those templates.
products:
  - Health
release: "264"
---
# Define a Problem Goal Intervention Library

Setting up a reusable Problem Goal Intervention (PGI) library helps you reduce the number of duplicate records in your org and maintain a greater level of data consistency across similar records. A PGI library consists of problem definitions, goal definitions, and action plan templates. Definitions in this library are used in care plan templates and are instantiated to their corresponding care plan components when users use those templates.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note We recommend restricting write and edit access on the library to just the admins to help your org maintain the library’s data integrity.

1. **[Create a Problem Definition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_problem_definition.htm&release=264.0.0&type=5)**  
    Problem definitions instantiate to problems when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as ICD codes, names, and descriptions. This information is copied over to Health Condition records when they’re instantiated.
2. **[Create a Goal Definition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_goal_definition.htm&release=264.0.0&type=5)**  
    Goal definitions instantiate to goals when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as names, descriptions, and categories. This information is copied over to Goal Assignment records when they’re instantiated.
3. **[Create an Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_action_plan_template.htm&release=264.0.0&type=5)**  
    Action Plan Templates instantiate to action plans and their interventions when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as the name, priority, duration, and so on. This information is copied over to Action Plan, Action Plan Item, and Task records when they’re instantiated.