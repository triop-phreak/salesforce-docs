---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fee8b008451b12b144c571a23e36f2dc2c979ba3437940ba47c5a9c758e19f27
title: Set Up Recurring Scheduling for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_recurring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_recurring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbd02f97b1937a7fcf42379583f55a5ba71857a1331a03f136517959f5c5d08e
description: Simplify the process of scheduling ongoing care such as physical therapy appointments that occur at regular intervals at a specified frequency. Add recurring scheduling to the Intelligent Appointment Management home page or the appointment guidance flow.
products:
  - Health
release: "264"
---
# Set Up Recurring Scheduling for Intelligent Appointment Management

Simplify the process of scheduling ongoing care such as physical therapy appointments that occur at regular intervals at a specified frequency. Add recurring scheduling to the Intelligent Appointment Management home page or the appointment guidance flow.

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
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96867e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96867e71 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96867e71 ">Health Cloud Appointment Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96867e71 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96867e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

This feature requires the use of Salesforce Scheduler as the back-end scheduling system.

1. To add recurring scheduling to the Intelligent Appointment Management home page, use Lightning App Builder.
    1. Open a page with the Intelligent Appointment Management component, such as a person account, clinical service request, or task page.
    2. Click the Setup icon, and then select **Edit page**.
    3. Click the tab used for appointment scheduling, and then click the Healthcare Appointment Scheduler component.
    4. Make sure a home page Omniscript such as healthCloudIAM\_HomePage\_multiLanguage is specified.
    5. Select **Show recurring scheduling**.
2. To add recurring scheduling to your appointment guidance flow, set the SchedulingOption output variable to Recurring. For details, see [Create an Appointment Guidance Flow](https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_an_appointment_guidance_flow.htm&release=264.0.0&type=5 "Create a custom screen flow that guides call center agents through the process of selecting the correct visit type and resources for a patient’s appointment. After a scheduler completes the appointment guidance steps, the flow sets the visit type, field values, and search preferences for the Intelligent Appointment Management console.").