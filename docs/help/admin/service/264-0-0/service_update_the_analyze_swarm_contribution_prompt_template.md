---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92b9c7aeb1793398a3e814f2eda613a388aa9d61c824ca09faedb93077442a38
title: Update the Analyze Swarm Contribution Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_update_the_analyze_swarm_contribution_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_update_the_analyze_swarm_contribution_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb9641b76ca842be2171434f0dff6aa46053fd0fd273c9654eba67078f11573e
description: Contribution Analysis uses the Analyze Swarm Contribution prompt template. To edit this template, create a new version of the read-only standard version. Update the instructions to use your tier values.
products:
  - Service Cloud
release: "264"
---
# Update the Analyze Swarm Contribution Prompt Template

Contribution Analysis uses the Analyze Swarm Contribution prompt template. To edit this template, create a new version of the read-only standard version. Update the instructions to use your tier values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19721e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19721e38 ">To create and activate a prompt template version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19721e38 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

You can change the instructions, such as the classification rubric and the tier mapping. The safety guardrails, the inputs, and the output format belong to the Swarm Contribution Analysis template type and can't be changed.

1. From Setup, in Quick Find, enter Prompt Builder, and then select **Prompt Builder**.
2. Search for the Analyze Swarm Contribution template, and then open it.
    
    ![Analyze Swarm Contribution template in Prompt Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_update_the_analyze_swarm_contribution_prompt_template.png)
3. To make changes, click **Save As** > **Save as New Version**.
    
    ![Save as New Version for the Analyze Swarm Contribution prompt template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_update_the_analyze_swarm_contribution_prompt_template_version.png)
4. Edit the instructions so they describe your tiers.
5. Save your changes, and then click **Activate**.
    
    To go back to the standard instructions, open the template, select the standard version, and activate it.