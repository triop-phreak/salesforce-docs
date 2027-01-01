---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73b32632e91b35983dd23c6522d632611b884e9545403ceb4b447f146e9dc714
title: Enable Tracking for Omnistudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_tracking_for_omnistudio_components_57610.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_tracking_for_omnistudio_components_57610.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cde08f18de24bc5db0a4471164a45cb9f919bb17a04076b0c2f09ee7058a2a0
description: You can enable tracking for Omnistudio components by configuring triggers.
release: "264"
---
# Enable Tracking for Omnistudio Components

You can enable tracking for Omnistudio components by configuring triggers.

These steps apply to Omnistudio customers.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** box, type omni, then select **Omni Interaction Configuration**.
3. Click **New Omni Interaction Configuration**.
4. Enter one of the following settings in the **Label** field. (The **Name** defaults to the same value.)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51114e103">
                  <p style="margin-bottom:0;">Vlocity Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51114e109">
                  <p style="margin-bottom:0;">Trigger Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e103 ">
                  <p style="margin-bottom:0;">Omniscripts</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e109 ">
                  <p style="margin-bottom:0;">Track_OmniScript</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e103 ">
                  <p style="margin-bottom:0;">Integration Procedures</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e109 ">
                  <p style="margin-bottom:0;">Track_IntProc</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e103 ">
                  <p style="margin-bottom:0;">Flexcards</p>
                </td>

                <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d51114e109 ">
                  <p>Track_CardFramework</p>
                  <p style="margin-bottom:0;">Track_CardPreview</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    You can enable tracking for specific events of specific component types. For example, to enable only StepActionTime events for Omniscripts, create a `Track_OmniScript_StepActionTime` trigger.
    
    You can enable tracking for specific Integration Procedures using a trigger of the format `Track_Type_SubType`. For example, if the Type is CheckContact and the SubType is CreditScore, the trigger name would be `Track_CheckContact_CreditScore`. When one Integration Procedure calls another, and you enable tracking only in the calling Integration Procedure, events in the called Integration Procedure are also tracked.
5. In the **Value** field, type true.
6. Click **Save**.
7. Repeat steps 3 through 6 for each trigger you want to add.