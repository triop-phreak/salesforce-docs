---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bada7c49940852e9ea701299a1df7c1eb68d674b4d55646db2a21a65a16c212
title: Partial Reschedule Versus Full Reschedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_partial_reschedule_versus_full_reschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_partial_reschedule_versus_full_reschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b8a4ff934033b40ded622802c8abeca5f033984d8469e2bb3ced4ee9c10fa2d
description: While with complete reschedule, you can create a series of appointments, with Partial Reschedule you can select a work type in the middle of an appointment series and rebook slots downstream for each work type that follows.
products:
  - Life Sciences
release: "264"
---
# Partial Reschedule Versus Full Reschedule

While with complete reschedule, you can create a series of appointments, with Partial Reschedule you can select a work type in the middle of an appointment series and rebook slots downstream for each work type that follows.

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

Here are the differences between full chain reschedule and partial reschedule.

| Full Reschedule | Partial Reschedule |
| --- | --- |
| You can reschedule slots only from the first work type. | You can reschedule slots starting from any work type except the first. |
| Creates two service appointment groups. | Uses the same service appointment group. |
| The status of the existing service appointment group is “Rescheduled”, and status of the new service appointment group is “Awaiting Approval.” | The status of the service appointment group remains the same, that is, “Awaiting Approval.” |
| Reschedules all appointments in a series. | Reschedules one or more appointments in a series. |

#### See Also

- [Partially Reschedule Appointment Slots for an Advanced Therapy](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_partially_reschedule_appointment_slots.htm&type=5&language=en_US)