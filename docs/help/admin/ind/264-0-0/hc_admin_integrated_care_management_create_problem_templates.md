---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb6868b9b002bb6f6e727b3901287745a8f34b5ff6e8ccff7b7d26cbeb17c85e
title: Add Problems to a Care Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_problem_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_problem_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96de5529ae434163003b57c156b6a8b7a228abdd87a0daac7e52058bea1130de
description: Add problems to a care plan template by creating care plan template problem records. A care plan template problem record references the appropriate care plan template and problem definition or problem goal definition records in it.
products:
  - Health
release: "264"
---
# Add Problems to a Care Plan Template

Add problems to a care plan template by creating care plan template problem records. A care plan template problem record references the appropriate care plan template and problem definition or problem goal definition records in it.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173795e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173795e64 ">To create a problem template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173795e64 ">Create access for Care Plan Template Problem</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173795e64 ">To edit a problem template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173795e64 ">Edit access for Care Plan Template Problem</td>

          </tr>
        </tbody>
      </table>

When you add a problem to a care plan template, the associated goals/interventions (action plan template and action plan template item) are inherently added too. You don't need to add them separately.

1. From the App Launcher, find and select **Care Plan Template Problems**.
2. Click **New**.
3. In the **Care Plan Template** field, select the care plan template that you want to add the problem to.
4. In the **Problem Definition** field, select a problem definition or a problem goal definition from your PGI library.
5. Enter a sequence number.
    
    This value is used to determine how the problems in your care plan are sorted.
6. Set the priority as **High**, **Medium**, or **Low**.
7. Save your template.