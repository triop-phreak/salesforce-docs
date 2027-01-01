---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10339e00dc919d434ce577f647943eced11df1f2738cedbd01bfef0970d1e767
title: Configure Data Capture for Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_change_data_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_change_data_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef9a4196ba55100e53ff95ed584c6fa80f1657c9383c2486360e163a5cbe25f
description: To make sure that the orchestrator is notified of any changes to the Care Program Enrollee Work Order and Care Program Enrollee Work Order Step records, configure data capture for these objects.
products:
  - Life Sciences
release: "264"
---
# Configure Data Capture for Objects

To make sure that the orchestrator is notified of any changes to the Care Program Enrollee Work Order and Care Program Enrollee Work Order Step records, configure data capture for these objects.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149661e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149661e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149661e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter **Change Data Capture** and select it.
2. On the Data Capture setup page, from Available Entities, find the Care Program Enrollee Work Order object, and move it to Selected Entities.
3. From Available Entities, find the Care Program Enrollee Work Order Step object, and move it to Selected Entities.
4. Save the changes.