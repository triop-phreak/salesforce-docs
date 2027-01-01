---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8a079c85c77216b0634bfbcf5fef45c155654d52d08e5ed92be4af14abeab20
title: Customize the Visibility of the Reschedule and Cancel Buttons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_customize_the_visibility_of_the_reschedule_and_cancel_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_customize_the_visibility_of_the_reschedule_and_cancel_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 963b859c27be8ccb3e99f7e8f7d717ac28045e1982d96a35e5314e1a9aff8d1a
description: The Determine Cancel and Reschedule Button Visibility autolaunched Salesforce Flow controls the display of the Reschedule and Cancel buttons on the Appointment Slots Lightning component. Clone the flow to add your custom logic to hide or show the buttons.
products:
  - Life Sciences
release: "264"
---
# Customize the Visibility of the Reschedule and Cancel Buttons

The Determine Cancel and Reschedule Button Visibility autolaunched Salesforce Flow controls the display of the Reschedule and Cancel buttons on the Appointment Slots Lightning component. Clone the flow to add your custom logic to hide or show the buttons.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26756e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26756e66 ">To edit the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26756e66 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

The Determine Cancel and Reschedule Button Visibility flow uses a couple of decision elements to control the visibility of the Reschedule and Cancel buttons. The flow checks whether a service appointment group exists for the care program enrollee’s record Id passed into the flow. If a service appointment group exists, the flow then checks whether the first appointment slot can be updated.

To customize the visibility of the Reschedule and Cancel buttons, clone the flow and add your custom logic.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **Determine Cancel and Reschedule Button Visibility**.
3. In Flow Builder, click **Save As**.
4. In the Save as new flow window, enter a flow label. The flow API name is auto-populated.
5. Add, remove, and modify the elements to add your custom logic.
6. Save and activate the cloned flow.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)