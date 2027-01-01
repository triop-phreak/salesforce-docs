---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7b6fcd05c0a2a63bb5b1c1e5f4bbecac90d1be9e3b28840cd9a1edea6dcf8f9
title: Give Service Reps Access to Work Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_generative_ai_work_summaries_give_agents_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_generative_ai_work_summaries_give_agents_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4338d60bf24b829082c8714fce18e95135ee762eb19b757939dae15751c0e39
description: Give service reps access to Work Summaries by assigning them the correct permission sets.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Give Service Reps Access to Work Summaries

Give service reps access to Work Summaries by assigning them the correct permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35054e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35054e56 ">To give service reps access to Einstein for Service Work Summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35054e56 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Select the service reps or profiles you want to use Work Summaries.
2. Assign your selected service reps the Work Summaries User permission set. The permission set is included with the Einstein for Service add-on license.
    
    ![The permission set page for Work Summaries User with Manage Assignment highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/work_summaries/work_summaries_user_assignment.png)
    
    If Work Summaries is enabled, users with the Work Summaries User permission set get access to the Wrap Up component in the service console.
3. (Optional) To use Work Summaries with Service Email, assign your users the Execute Prompt Templates user permission.
4. (Optional) To use Work Summaries in agent, assign service reps the Use Einstein Copilot for Salesforce user permission and the Prompt Template user permission.