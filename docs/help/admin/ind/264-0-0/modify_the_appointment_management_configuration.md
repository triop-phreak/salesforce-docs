---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a4fd21266b7601de63034c265ac3db6e7af51cbab2fa1c3a4daaf71058bddb
title: Modify the Intelligent Appointment Management Configuration for Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modify_the_appointment_management_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modify_the_appointment_management_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b8418ae150088719b6a86c446dc0f832ee948c4d3c64b3621d6710cea2bc844
description: To use Einstein Discovery predictions, add Attendance Threshold Percent and Best Time Slots Definition values to the Intelligent Appointment Management configuration.
products:
  - Health
release: "264"
---
# Modify the Intelligent Appointment Management Configuration for Einstein Discovery

To use Einstein Discovery predictions, add Attendance Threshold Percent and Best Time Slots Definition values to the Intelligent Appointment Management configuration.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82632e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82632e66 ">To use Einstein Discovery</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82632e66 ">CRM Analytics for Healthcare</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82632e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82632e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Appointment Management Configuration, and then select **Intelligent Appointment Management Configuration**.
2. Edit the active Intelligent Appointment Management Configuration record.
3. Enter a number from 1 through 100 for the **Attendance Threshold Percent**.
    
    The **Attendance Threshold Percent** is the optimum percentage of completed appointments. It’s used to highlight preferred time slots based on attendance prediction from Einstein Discovery. For example, if you enter 50 as the **Attendance Threshold Percent**, time slots where the attendance probability is 50 or higher are highlighted.
4. Enter the prediction ID in the **Best Time Slots Definition** field.
5. Save your changes.