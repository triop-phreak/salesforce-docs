---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b672cd985c7da6c8bf913da798113ab4a8ce9cd01bed497f408292347c3fb373
title: Stage Start Conditions in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_stage_start_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stage_start_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07489bcfcf1678e5c7c265bb0069023628a77506a66ff8636ab78f896d2a081b
description: Review the start condition options available when you create or edit a stage in a blueprint in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Stage Start Conditions in Regrello

Review the start condition options available when you create or edit a stage in a blueprint in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d24652e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d24652e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Stage Start Conditions

 
| Start Condition | Execution Behavior |
| --- | --- |
| When the workflow starts | The stage activates immediately when the workflow starts. This is the default for the first stage. |
| Based on specific workflow conditions | The stage starts when the workflow starts, but only if the workflow meets specific criteria. For example, the stage starts if Region equals Asia. |
| After the previous stage completes | The stage starts automatically after the directly preceding stage finishes. |
| After specific stages | The stage waits for one or more specific stages to complete. Use this option to merge multiple branches back into one path. |
| Based on specific stage conditions | The stage starts only after specified previous stages finish and data meets specific criteria. |
| On a specific date | The stage remains locked until a designated calendar date. |