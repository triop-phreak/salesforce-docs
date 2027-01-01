---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cbf37c9cde1a5b7257e509954be65fb9ef5fe4d83fa0b6be8756cb519faf48b
title: Considerations for Appointment Guidance Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_considerations_for_appointment_guidance_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_considerations_for_appointment_guidance_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57f5e9339866bb7bcbb0b50eb2b8a8b81605adcc6761bc4549cd7b60770c3b6b
description: The Appointment Guidance custom screen flow opens up a range of options for setting visit type, engagement channel, and provider preferences. There are important considerations to keep in mind when setting up the data so that you don’t cause errors in the search function for providers, assets, and appointment slots.
products:
  - Health
release: "264"
---
# Considerations for Appointment Guidance Flow

The Appointment Guidance custom screen flow opens up a range of options for setting visit type, engagement channel, and provider preferences. There are important considerations to keep in mind when setting up the data so that you don’t cause errors in the search function for providers, assets, and appointment slots.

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
    </table>

## Permission Assignments

Assign the appropriate permissions to the call center agents who run the flow. For details, see [Create Call Center Agent and Care Coordinator Users](https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_call_center_agent_and_care_coordinator_roles.htm&release=264.0.0&type=5 "Create profiles for call center agents and care coordinators if these profiles don't exist already. People in these roles book appointments for patients in Intelligent Appointment Management. After you create the profiles, you create user records and assign permission sets.").

## Objects

- The Service Appointment object records the patient appointment.
- The Work Type object records the visit type.
- The Engagement Channel Work Type object records the channel of the appointment, such as in-person, phone, or video.

## Workflow

- If no visit type is selected in the Intelligent Appointment Management console, you can set the visit type in the flow but you can't set the channel.
- If the visit type is selected in the Intelligent Appointment Management console and then the appointment guidance flow runs, then you can set the channel.
- If the engagement channel is invalid and the work type is correct, then the provider search runs automatically, but shows an error.
- If the appointment guidance flow sets a channel for the visit type, but the data for channels isn’t set up, the flow shows an error message.
- To verify patient prerequisites as part of the scheduling workflow, we recommend you use a separate flow distinct from your appointment guidance flow. Then link your prerequisites flow to a work type code set bundle so that it runs before a scheduler books an appointment for that work type. If a scheduler changes the patient selected on the appointment confirmation screen, a prerequisites flow linked to a work type runs for the newly selected patient. For details, see [Verify Prerequisites for Appointments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prerequisites_check.htm&release=264.0.0&type=5 "Ensure that patients receive the most appropriate care based on prerequisites such as their age and medical history. Build a prerequisite check flow that determines a patient's eligibility for a visit type, and then link your flow to a visit type. A prerequisites check in the scheduling workflow alerts schedulers and can prevent them from booking appointments if the patient doesn’t meet the required criteria.").

## Search Preference Behavior for Work Types with Care Specialties

When an Appointment Guidance flow returns a SchedulingOption of Asset, Intelligent Appointment Management initially sets Asset as the preferred search option. However, if the Work Type returned by the flow has one or more associated Care Specialties, IAM treats the Work Type as provider-oriented and defaults the search preference to Provider. The Work Type’s Care Specialty configuration takes precedence over the SchedulingOption returned by the guidance flow.

- Work Types with Care Specialty associations default to Provider search.
- This default can override a flow-provided SchedulingOption of Asset.
- For asset-based scheduling, associate the Work Type with WorkTypeAssetType records instead of Care Specialties.
- Users can manually switch the search preference to Asset, and their selection is respected.

#### See Also

- [Configure Appointment Guidance](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_appointment_guidance.htm&release=264.0.0&type=5 "Provide call center agents or schedulers with guidance for choosing the best provider, facility, asset, and appointment slot for a patient. The Intelligent Appointment Management component includes the option to select a custom screen flow to use for Appointment Guidance.")