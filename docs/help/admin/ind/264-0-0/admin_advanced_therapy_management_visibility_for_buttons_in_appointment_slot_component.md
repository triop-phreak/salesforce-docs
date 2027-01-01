---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84ae1c78f963ca399b644251a1be03d9a73bf850e6b220fe5f1238ebbb9316d5
title: Visibility for Buttons in Appointment Slot Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_visibility_for_buttons_in_appointment_slot_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_visibility_for_buttons_in_appointment_slot_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddeeee8320e6460187daeaa035c97bf4138bbcfbe1a9f9745a1c62140f1f54dd
description: In Advanced Therapy Management, the status of the related service appointment group and the individual service appointments in the group determines the visibility of the Book New Slots, Reschedule Slots, and Cancel Slots buttons. You can provide conditional visibility of the Reschedule and Cancel buttons by cloning the Determine Cancel and Reschedule Button Visibility flow.
products:
  - Life Sciences
release: "264"
---
# Visibility for Buttons in Appointment Slot Component

In Advanced Therapy Management, the status of the related service appointment group and the individual service appointments in the group determines the visibility of the Book New Slots, Reschedule Slots, and Cancel Slots buttons. You can provide conditional visibility of the Reschedule and Cancel buttons by cloning the Determine Cancel and Reschedule Button Visibility flow.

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
    </table>

At any point in time, there’s only one service appointment group that is active, which means the appointment is in progress.

## Book New Slots

The Book New Slots button is visible on the Care Program Enrollee record pages when no service appointment groups are booked, and when there’s an inactive service appointment group with a Canceled or Rescheduled status. The button is also visible on the record pages of the Case, Account, and Opportunity objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Book New Slots button is visible only when the care program enrollee’s status is Active. When the care program enrollee’s status is Inactive, the button is disabled.

## Reschedule Slots and Cancel Slots

The Reschedule Slot and Cancel Slot buttons are visible on the service appointment group only if the service appointment group status is Awaiting Approval, None, or Scheduled.

Here are some scenarios that affect the visibility of the Book New Slots, Reschedule Slots, and Cancel Slots buttons, in the form of a table.

    
| Scenario | Service Appointment Group (Active or InActive | Visibility of Book New Slots button | Visibility of Reschedule Slots button | Visibility of Cancel Slots button |
| --- | --- | --- | --- | --- |
| The Appointment Slot tab is empty because there are no service appointment groups. | Inactive or Not applicable | Visible | Hidden | Hidden |
| The QTC coordinator books slots and creates a service appointment group. Each service appointment’s status is set to **None**, and the service appointment group status is **Awaiting Approval**. | Active | Hidden | Visible | Visible |
| The GTC coordinator approves the booking and the status of the service appointment group is **Scheduled**. | Active | Hidden | Visible | Visible |
| The QTC coordinator opts for partial rescheduling. The statuses of the deleted slots are **Canceled** and newly rescheduled slots are **None**. The service appointment group status is still **Awaiting Approval**. | Active | Hidden | Visible | Visible |
| The QTC coordinator opts for full chain rescheduling and creates a service appointment group, with the statuses of all service appointments as **None**, and service appointment group status set to **Awaiting Approval**. The original service appointment group status is **Rescheduled** (inactive), but the new group is active. | Active | Hidden | Visible | Visible |
| The QTC coordinator cancels the service appointment group. The statuses of both the service appointment group and all service appointments are **Canceled**. | Inactive | Visible | Hidden | Hidden |

- **[Customize the Visibility of the Reschedule and Cancel Buttons](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_customize_the_visibility_of_the_reschedule_and_cancel_buttons.htm&release=264.0.0&type=5)**  
    The Determine Cancel and Reschedule Button Visibility autolaunched Salesforce Flow controls the display of the Reschedule and Cancel buttons on the Appointment Slots Lightning component. Clone the flow to add your custom logic to hide or show the buttons.