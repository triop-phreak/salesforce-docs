---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256b000e666cc1ea234ed71116c70bf9c579a7af0cf93de9bd47d36269ad20fb
title: Assign Permission Sets for Assessment Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management__assessment_summary_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629bb10f6160bc50a999a004974bffce0ea18d3d42c9509931a4f87dc6950fad
description: Assign permissions according to each user's responsibilities. Care coordinators need the appropriate permissions to generate a summary and manage suggested actions.
products:
  - Health
release: "264"
---
# Assign Permission Sets for Assessment Summaries

Assign permissions according to each user's responsibilities. Care coordinators need the appropriate permissions to generate a summary and manage suggested actions.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154275e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154275e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154275e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5) and assign the permission set to your users who generate assessment summaries.

1. From Setup, in the Quick Find box, enter Users, and then select Users.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Assign these permission sets:
    
    - Care Plans Access
    - Context Service Runtime
    - Health Cloud Foundation
    - Prompt Template User
    - Generative AI Assessment Summary
    - The [permission set](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US) that you created for unmetered AI usage.
5. Save your changes.