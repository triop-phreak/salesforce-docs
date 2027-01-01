---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71215770beac7c1303209b5663d757b4ba3d0a6d9d2ca24c8059d6826f9a3db2
title: Considerations for Creating a Custom Review Service Appointment Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_for_creating_a_custom_review_service_appointment_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_for_creating_a_custom_review_service_appointment_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c60b11a1ae79db13e7fb5ed8ac92caf911a493864105b1cea803a4864885924
description: If you want to customize the Review Service Appointment screen beyond the inbuilt customization options, create your own screen. For example, create a custom Review Service Appointment Screen if you want to prefill values on the Review Service Appointment screen for guest flows.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Creating a Custom Review Service Appointment Screen

If you want to customize the Review Service Appointment screen beyond the inbuilt customization options, create your own screen. For example, create a custom Review Service Appointment Screen if you want to prefill values on the Review Service Appointment screen for guest flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Functionality of the Review Service Appointment Screen

The Review Service Appointment screen uses its input attributes to:

- Provide users the ability to review and modify attributes before saving appointments.
- Generate a JSON string that is used by the Save Appointment action.

In default flows, the input attributes of the Review Service Appointment screen are captured by other screen components and stored in the ServiceAppointment flow variable. For example, the Select Service Territory component in the Location screen captures and stores ServiceTerritoryId in the ServiceAppointment variable. ServiceTerritoryId is then passed to the Review Service Appointment screen by using the Service Territory ID input attribute.

The Review Service Appointment screen shows the input attribute values and lets users modify the values. The screen uses input attribute values and user inputs to generate a JSON string. The screen stores the string in the flow variable that is specified in the Additional Field Values output attribute. The flow variable is used as an input to the Service Appointment Fields attribute in the Save Appointment action.

The Save Appointment action uses the JSON string—along with other inputs—to create or modify service appointments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Predefined flows use the ServiceAppointmentFields flow variable in:

- Additional Field Values in the Review Service Appointment component
- Service Appointment Fields in the Save Appointment action

Run a flow in the debug mode to see an example of what's passed to the Save Appointment action. You can see all the attributes and their values including the JSON string in the serviceAppointmentFields attribute.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example A JSON string that the Review Service Appointment screen generated:

```json
({"AdditionalInformation":"","AppointmentType":"call","Comments":"","ParentRecordId":"001B000001McLhMIAV","ServiceTerritoryId":"0HhB0000000TaHOKA0","ServiceResourceId":"0HnB0000000Tav3KAC","WorkTypeGroupId":"0VSB0000000L6XyOAK","Street":"1 Market Street","City":"San Francisco","State":"CA","Country":"United States","PostalCode":"94105","SchedStartTime":"2021-11-10T16:30:00.000Z","SchedEndTime":"2021-11-10T17:30:00.000Z","Description":"","isSlotChanged":false})
```

## Create a Custom Review Service Appointment Screen

Use Aura or Lightning Web Components (LWC) to create a custom Review Service Appointment screen that generates a JSON string that contains the required values.

Ensure that the JSON string contains these attributes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55646e121">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55646e124">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55646e127">Data Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">ParentRecordId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>The ID of the parent record for which the service resource is selected. Supported
                values are account ID, case ID, and opportunity ID. This field isn’t required for
                unauthenticated (guest) user flows.</p>
              <p style="margin-bottom:0;">Example: 001xx000003GZQFAA4</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">SchedStartTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>The start time of the time slot.</p>
              <p style="margin-bottom:0;">Example: 2021-06-14T19:00:00Z</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">SchedEndTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>The end time of the time slot.</p>
              <p style="margin-bottom:0;">Example: 2021-06-14T19:30:00Z</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">ServiceTerritoryId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>The ID of the service territory.</p>
              <p style="margin-bottom:0;">Example: 0Hhxx0000004DUuCAM</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">ServiceResourceId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>The ID of the service resource.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DiiCAE</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">WorkTypeGroupId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>Used only for new appointments. The ID of the work type group.</p>
              <p style="margin-bottom:0;">Example:
                0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">IsAnonymousBooking</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p>Indicates whether anonymous booking is enabled.</p>
              <p style="margin-bottom:0;">The predefined flows use the
                allowAnonymousBooking variable to store this value.</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">isSlotChanged</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">Indicates whether it’s an existing appointment. Set this value to <code>true</code> for all appointment modifications, and set it to <code>false</code> for all new appointments.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e121 ">schedulingPolicyName</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e124 ">
              <p style="margin-bottom:0;">Optional. The developer name of the scheduling policy. This field is used if you
                configure a custom scheduling policy in flows.</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55646e127 ">String</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Add Components to Salesforce Scheduler Flow Screens](https://help.salesforce.com/s/articleView?id=platform.ls_add_components_to_salesforce_scheduler_flow_screens.htm&release=264.0.0&type=5 "Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.")
- [Modify the Review Service Appointment Screen](https://help.salesforce.com/s/articleView?id=platform.ls_modify_the_review_service_appointment_screen.htm&release=264.0.0&type=5 "To modify the Review Service Appointment Screen layout for users, change the Service Appointment layout assigned to the users' profile.")
- [Add Validation Rules to Service Appointment Fields](https://help.salesforce.com/s/articleView?id=platform.ls_add_validation_rules_to_service_appointment_fields.htm&release=264.0.0&type=5 "Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.")
- [Autofill Fields in the Appointment Review Screen](https://help.salesforce.com/s/articleView?id=platform.ls_autofill_fields_in_the_appointment_review_screen.htm&release=264.0.0&type=5 "Autofill fields, such as phone and email, in the appointment review screen for inbound and outbound flows.")
- [_Unofficial SF_: Build your own appointment review screen](https://unofficialsf.com/build-your-own-appointment-review-screen/)