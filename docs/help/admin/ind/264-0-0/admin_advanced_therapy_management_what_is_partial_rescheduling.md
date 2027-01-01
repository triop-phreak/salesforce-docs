---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94da588e8465b7f01a2658531a1cb941035b6df934cac1ec2c3f5df469c6a432
title: What Is Partial Rescheduling in Advanced Therapy?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_what_is_partial_rescheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_what_is_partial_rescheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd0f4c7c8238d74507658759ac2f5386fc7f541ef71d7b789e195ac474c682d9
description: Unlike a complete reschedule, partial reschedule cancels slots downstream from the work types you start with, and creates appointments in the existing service appointment group.
products:
  - Life Sciences
release: "264"
---
# What Is Partial Rescheduling in Advanced Therapy?

Unlike a complete reschedule, partial reschedule cancels slots downstream from the work types you start with, and creates appointments in the existing service appointment group.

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

Partial reschedule starts with the work type to reschedule; appointments for subsequent work types are rescheduled accordingly based on the defined lead time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The lead time restriction doesn’t apply for the work type that precedes the work type being rescheduled.

Let’s look at an example. Initially, you have apheresis booked on December 1, manufacturing on December 4, and infusion on December 7. Each work type has a lead time of two days because it takes two days to move the biosample from one service territory to another. Unfortunately, there’s a delay while transporting the biosample from the apheresis center to the manufacturing site, so you must reschedule the appointment for the manufacturing work type. Because of the required lead time, you’re required to reschedule the infusion work type as well.

In partial rescheduling, you select December 8 as the new slot date for manufacturing, and infusion is automatically rescheduled to December 10.

Partial rescheduling also accommodates scenarios in which the treatment center coordinator wants to move up an appointment due to criticality of the patient’s medical condition. Partial rescheduling lets you disregard the lead time restriction for the preceding work type.

Let’s go back to the example, where apheresis was booked on December 1, manufacturing on December 4, and infusion on December 7. The condition of the patient is now critical, so the engineered biosample is transported overnight from the manufacturing lab to the infusion service territory. Using partial rescheduling, the treatment center coordinator can disregard the lead time of the preceding work type (manufacturing) and reschedule the appointment for the infusion work type from December 7 to December 5.

- **[Partial Reschedule Versus Full Reschedule](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_partial_reschedule_versus_full_reschedule.htm&release=264.0.0&type=5)**  
    While with complete reschedule, you can create a series of appointments, with Partial Reschedule you can select a work type in the middle of an appointment series and rebook slots downstream for each work type that follows.