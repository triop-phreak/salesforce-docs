---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559ec92f4f3ee1f8e6af0983653e10a057753be23a12aef6fbbf06028ce3367d
title: Configure Assessment Tasks for Key Account Managers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_assess_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_assess_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55d9cc0f3a49d8b3e3bd2eef0f3702e0916011e4ec508d6fbbe118161e1e054e
description: Configure assessment tasks so key account managers (KAMs) can track and update strategic initiatives linked to action plans from the visit record page.
products:
  - Life Sciences
release: "264"
---
# Configure Assessment Tasks for Key Account Managers

Configure assessment tasks so key account managers (KAMs) can track and update strategic initiatives linked to action plans from the visit record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d216660e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216660e71 ">Modify the Visit record page and configure the Related List - Life Sciences
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216660e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216660e71 ">Access the Admin Console to generate the metadata cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216660e71 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in **Lightning App Builder**, edit the Visit record page.
2. Drag the **Related List - Life Sciences** component onto the page.
3. In the component properties pane, configure these settings:
    
    - **Object API Name**: AssessmentTask
    - **Field Set API Name**: lsc4ce\_\_RelatedList lsc4ce\_\_AssessmentTaskListView
    - **Label API Name**: Assessment Tasks
    - **Icon**: standard:task
    - **Action Handler API Name**: AssessmentTaskActionsHandler
    - **Where Clause**:
        
        ```
        AssignedToId = '{userId}' AND Status != 'Completed' AND ReferenceRecord.Type IN ('ActionPlan') AND PartyReferenceRecordId IN (SELECT AccountId FROM Visit WHERE Id = '{recordId}')
        ```
    - **Show record count**: Selected
4. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).