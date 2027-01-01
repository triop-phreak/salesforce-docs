---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a394b3c3b78fdea56b3befdd58321a5d05ca9206d4d5271ef03b18fb54b0c5cc
title: Change Process Orchestration For Push Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_change_process_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_change_process_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a7a7c01bc098680d5470aa4f60608069f138f4b82663e1898b4caaf09ccae4d
description: Processes run during different times of the day. Change the process orchestration from batch processing to orchestration for the Push Promotion Process to ensure that the process, which is typically initiated during the day, gets completed faster.
products:
  - Consumer Goods
release: "264"
---
# Change Process Orchestration For Push Promotions

Processes run during different times of the day. Change the process orchestration from batch processing to orchestration for the Push Promotion Process to ensure that the process, which is typically initiated during the day, gets completed faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119645e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119645e66 ">To change process orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119645e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For System Settings, click **Manage**.
3. Click **New**.
4. For Name, enter PushPromotionOrchestrationMode, and for Value, enter Orchestrator.
5. Save your changes.