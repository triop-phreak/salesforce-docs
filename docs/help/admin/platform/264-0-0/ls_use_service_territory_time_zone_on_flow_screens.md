---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16390fd1ce454b5eb7081f3c4045f9e9f2a3ca580c6040a83427f8886a19d3e1
title: Use Service Territory Time Zone on Flow Screens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_use_service_territory_time_zone_on_flow_screens.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_use_service_territory_time_zone_on_flow_screens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f39ff37b606722e359b2d7a55fcc9094f9bf4a64e96bc33b54b48d46e735903e
description: By default, Salesforce Scheduler shows time based on the time zone of the user who's scheduling the flow. But sometimes it makes more sense to show time based on the time zone of the selected service territory. For example, when customer service representatives schedule appointments for multiple locations. In such scenarios, set the value of the DefaultTimeZone variable to use the service territory time zone.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Use Service Territory Time Zone on Flow Screens

By default, Salesforce Scheduler shows time based on the time zone of the user who's scheduling the flow. But sometimes it makes more sense to show time based on the time zone of the selected service territory. For example, when customer service representatives schedule appointments for multiple locations. In such scenarios, set the value of the DefaultTimeZone variable to use the service territory time zone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37943e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">To modify page layouts for Service Appointment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e66 ">
              <ul>
                <li>View Setup and Configuration</li>

                <li>Customize Application</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When you modify flows to use service territory time zone, the default value in the time zone dropdown list is also set to the service territory time zone. For example, the Time Zone dropdown list on the Select Service Appointment Time screen.

The steps to use the service territory time zone on flow screens are the same for inbound, outbound, and guest flows.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click the flow for which you want to use the service territory time zone.
3. In Flow Builder, on the Manager tab, under Variables, click **DefaultTimeZone**.
4. In the Default Value field, enter {!ServiceAppointment.ServiceTerritory.OperatingHours.TimeZone}.
5. Click **Done**.
6. Click **Save As**.
7. Enter values for Flow Label and Flow API Name, and then save your changes.
    
    An instance of the flow is created.
8. Activate the flow.
9. Add the flow instance to the page layout from which the flow is to be used.
    
    For more information, see [Set Up a Custom Outbound Flow (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_create_custom_action.htm&release=264.0.0&type=5 "To give your users access to a customized version of the Outbound New Appointment flow or Outbound Modify Appointment standard flow template, create an action and add it to the relevant page layout.").