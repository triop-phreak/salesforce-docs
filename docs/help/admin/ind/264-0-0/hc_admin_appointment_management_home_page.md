---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfb67325b808419a241b85498bb26a3e78dc3f902be70baf37dd1ff06e18b0f5
title: Customize the Intelligent Appointment Management Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_home_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_home_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60de3577daab460165f17536b3a77fce6b7ae35405b6797247e772000b3652be
description: A home page Omniscript included with Health Cloud gives schedulers and care coordinators access to appointment scheduling workflows and appointment guidance in one convenient location. Use the home page as is or customize the home page Omniscript and Flexcards to tailor the appointment scheduling experience to the unique needs of your organization.
products:
  - Health
release: "264"
---
# Customize the Intelligent Appointment Management Home Page

A home page Omniscript included with Health Cloud gives schedulers and care coordinators access to appointment scheduling workflows and appointment guidance in one convenient location. Use the home page as is or customize the home page Omniscript and Flexcards to tailor the appointment scheduling experience to the unique needs of your organization.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194331e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">To edit Omniscripts and Flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">Omnistudio Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">To use the home page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194331e69 ">
              <p>Omnistudio User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Omnistudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The home page Omniscript included with Health Cloud includes Flexcards that provide access to single-resource, multi-resource, and multi-step appointment workflows, and to appointment guidance. Examples of customization include removing workflows or applying conditions to workflow visibility.

1. From the App Launcher, find and select the OmniStudio app, then select **OmniStudio Flexcards**.
2. Click a Flexcard name and then open the latest version of the Flexcard.
    
     
    | Flexcard Name | Description |
    | --- | --- |
    | HealthCloudIAMSingleResourceApptCard | Launches the single-resource appointment scheduling workflow |
    | HealthCloudIAMMultiStepApptCard | Launches the multi-step appointment scheduling workflow |
    | HealthCloudIAMMultiResourceApptCard | Launches the multi-resource appointment scheduling workflow |
    | HealthCloudIAMRecurringApptCard | Launches the recurring appointment scheduling workflow |
    | HealthCloudIAMApptGuidanceCard | Launches the appointment guidance workflow |
3. Click **Clone**.
4. Select Flexcard elements and edit their properties. Then activate the customized Flexcard.
    
    A PubSub event on each Flexcard launches an appointment workflow. Each event uses a Channel Name of iamHomeScreen, an Event Name of showApptCard, and a unique input parameter key.
    
     
    | Flexcard Name | Input Parameter Key |
    | --- | --- |
    | HealthCloudIAMSingleResourceApptCard | showSingleResourceApptCard |
    | HealthCloudIAMMultiStepApptCard | showMultiStepApptCard |
    | HealthCloudIAMMultiResourceApptCard | showMultiResourceApptCard |
    | HealthCloudIAMRecurringApptCard | showRecurringApptCard |
    | HealthCloudIAMApptGuidanceCard | showApptGuidanceCard |
5. From the OmniStudio app menu, find and select **Omniscripts**.
6. Click **healthCloudIAM/HomePage**, and then open the latest version of the **Home Page** Omniscript.
7. Click **New Version**.
8. Select Omniscript elements and edit their properties. Then activate the customized Omniscript.
    
    Actions in the Omniscript correspond to appointment workflow Flexcards in the previous step. Conditional View properties are set up to show each Flexcard if the workflow attribute is selected in the Healthcare Scheduler Lightning web component.
    
    Replace existing Flexcards with your custom Flexcards. To always show an appointment workflow on the home page, don't include a view condition. If you add view conditions, you must include these view conditions set as either `true` or `false`. The Healthcare Appointment Scheduler component relies on these view conditions and without them, the buttons that launch the appointment workflows don’t work.
    
     
    | Flexcard | View Condition |
    | --- | --- |
    | Single-resource appointment workflow | showSingleResourceApptCard |
    | Multi-step appointment workflow | showMultiStepApptCard |
    | Multi-resource appointment workflow | showMultiResourceApptCard |
    | Recurring appointment scheduling workflow | showRecurringApptCard |
    | Appointment Guidance workflow | showApptGuidanceCard |
9. In the Lightning App Builder, edit a page with the Intelligent Appointment Management console such as the account page. Select the Healthcare Appointment Scheduler component on that page and then, for Home Page, select your customized Omniscript. The Omniscript appears on the Schedule Appointments tab.
10. Save your changes.

#### See Also

- [Omnistudio Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&type=5&language=en_US)
- [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)