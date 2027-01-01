---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e91291f32215c3a535f2828583ab0c7d9cdf985b71663b1e082aab908684e7d3
title: Add the Intelligent Appointment Management Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_configure_intelligent_appointment_management_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_intelligent_appointment_management_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c50e6cb02b19e3cca800cc3fb7e6ef36e05eb01af04b8071c7869a42ebbc471
description: Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.
products:
  - Health
release: "264"
---
# Add the Intelligent Appointment Management Component to Record Pages

Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142362e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">Health Cloud Foundation</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">To edit Lightning Pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142362e66 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. On a person account, clinical service request, or task record page, click the Setup icon, and then select **Edit page**.
2. Select the page component, and the select **Add Tab** in the page properties panel.
3. To rename the tab, select it.
    1. Click the **Tab Label** field and select **Custom**.
    2. Enter a descriptive name, and then click **Done**.
4. Drag the Healthcare Appointment Scheduler component to the tab.
    
    The Healthcare Appointment Scheduler component works best on Lightning pages with two regions. Pages with three regions don’t render all of the component's elements consistently.
    
    The Healthcare Appointment Scheduler component shows users a list of up to 25 providers. The order of the providers in the list is random.
5. In the Healthcare Appointment Scheduler component properties, select the Appointment Guidance flow, and then specify a label and auto-launch option.
    
    This flow is an optional feature that you can configure after you save and activate the Healthcare Appointment Scheduler component. For details about configuring this feature, see [Appointment Guidance](https://help.salesforce.com/s/articleView?id=ind.hc_iam_appointment_guidance.htm&release=264.0.0&type=5 "Choosing the perfect appointment for a patient can be difficult, but logically walking through a flow that can take the guesswork out of it. Create a custom screen flow to launch in the Intelligent Appointment Management console that guides your call center operators or care coordinators when setting a patient appointment.").
6. To give users the ability to book rooms, equipment, and other assets, for Appointment Resources, select either **Assets** or **Providers and Assets**. Edit Asset Search Panel Fields and Asset Search Results Fields. For details, see [Set Up Asset Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_asset.htm&release=264.0.0&type=5 "Provide schedulers a way to efficiently book rooms, equipment, and other assets exclusively or along with providers. Create the required asset records, set up your back-end scheduling system for asset scheduling, and add asset scheduling to the Intelligent Appointment Management console.").
7. Configure **Search Panel Fields** and **Search Results Fields**.
    
    The Search Panel fields are grouped into basic and advanced search fields. The Search Results fields are shown in the provider’s card.
    
    1. To add fields, click **Add Field**. Each time you click Add Field, any fields configured since the component was last updated are added. Click Add Field multiple times to see all the available fields. The Add Field button appears unavailable after all fields have been added.
    2. To remove a field, click ![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_admin_appointment_management_delete_field.png).
    3. To hide the advanced search fields by default, select **Hide Advanced Search**.
    4. Set Miles or Kilometers as the **Distance Unit** used to search for appointments within a certain distance of the patient’s address.
8. Select the features to include in the component.
    
     
    | Component Attribute | Details |
    | --- | --- |
    | **Show provider badge** | Indicate the patient’s assigned provider and which providers have been associated with this patient in the past. |
    | **Show multi-step scheduling** | Give users the ability to book a series of related at predetermined intervals, such as a 3-step vaccination series. For details, see [Set Up Multi-Step Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_setup.htm&release=264.0.0&type=5 "Make it easier for schedulers to book a series of related appointments at once. Create templates that specify the types of appointments to book in a series, in the right order, and at the right time intervals. A prebuilt workflow walks schedulers through the steps to book each of the appointments and confirms the availability of appointment slots each step of the way. Schedulers can skip appointments in a series, cancel one or all of the appointments in a series, and act swiftly when notifications alert them to scheduling issues."). |
    | **Show appointments list** | Show booked appointments in a separate tab. From the appointment list, users can select Modify Appointment and Cancel Appointment actions. For details, see [Show an Appointment List with Modify and Cancel Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_modify_appointment.htm&release=264.0.0&type=5 "Make it convenient for schedulers to modify and cancel appointments by showing the list of existing appointments on the console. From the appointment list, users can click the Modify Appointment action to change appointment details such as the date, time, provider, and asset. Users can also click the Cancel Appointment action to cancel individual appointments."). |
    | **Show multi-resource scheduling** | Give users the ability to book multiple providers, rooms, equipment, and other assets for an appointment. For details, see [Set Up Multi-Resource Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_resource.htm&release=264.0.0&type=5 "Improve care coordination by ensuring that all relevant providers and assets are available for patient appointments. Add multi-resource scheduling to the Intelligent Appointment Management console and enable related features."). |
    | **Show recurring scheduling** | Give users the ability to book a series of ongoing appointments at a specified frequency, such as physical therapy appointments that occur every Wednesday for 12 weeks. For details, see [Set Up Recurring Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_recurring.htm&release=264.0.0&type=5 "Simplify the process of scheduling ongoing care such as physical therapy appointments that occur at regular intervals at a specified frequency. Add recurring scheduling to the Intelligent Appointment Management home page or the appointment guidance flow."). |
    | **Show time zone** | Show a Time Zone setting that schedulers can use to select the patient's time zone instead of their own time zone. This makes it easier for schedulers to coordinate with patients and helps the patients to avoid missed appointments due to time zone confusion or errors. For details, see [Manage Time Zones During Patient Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_time_zone_management.htm&release=264.0.0&type=5 "The appointment scheduling pages include a Time Zone setting that shows the logged in user’s time zone by default. Schedulers can use this setting to select the patient's time zone instead of their own time zone. This makes it easier for schedulers to coordinate with patients and helps the patients to avoid missed appointments due to time zone confusion or errors. Schedulers can select the patient’s time zone during the initial booking and they can select a different time zone if the patient requests changes later."). |
    | **Allow group scheduling** | Gives users the ability to schedule appointments for groups, such as behavioral health sessions, appointments for minors and their legal guardians, or group immunization appointments. For information, see [Intelligent Appointment Management Group Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_group_scheduling.htm&release=264.0.0&type=5 "Schedule a single appointment for multiple patients or attendees by using group scheduling. Support immunizations, medical appointments, and behavioral health sessions for groups through all channels to help care coordinators provide patients with exceptional care."). |
9. To give appointment schedulers quick access to appointment scheduling workflows and appointment guidance, specify a home page.
    
    To use the home page Omniscript included with Health Cloud, select **healthCloudIAM\_HomePage\_multiLanguage**. Or select your customized home page Omniscript.
    
    For details about configuring a custom Omniscript, see [Customize the Intelligent Appointment Management Home Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_home_page.htm&release=264.0.0&type=5 "A home page Omniscript included with Health Cloud gives schedulers and care coordinators access to appointment scheduling workflows and appointment guidance in one convenient location. Use the home page as is or customize the home page Omniscript and Flexcards to tailor the appointment scheduling experience to the unique needs of your organization.").
10. Save and activate the page as needed.
11. Return to the record page.
12. To add an appointments related list to a page, add the Service Appointments related list to the page layout.
    1. On a person account page, click the Setup icon, and then select **Edit Object**.
    2. Click **Page Layouts**, then click **Person Account Layout**.
    3. Click **Related Lists** in the palette.
    4. Drag **Service Appointments** from the palette into the Related Lists section of the canvas.
    5. In the Related List section, clear the **New** button.
    6. Click **Save**, and then click **Yes** to overwrite users’ customizations.
    7. Repeat these steps for clinical service request and task page layouts.

#### See Also

- [Configure Appointment Guidance](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_appointment_guidance.htm&release=264.0.0&type=5 "Provide call center agents or schedulers with guidance for choosing the best provider, facility, asset, and appointment slot for a patient. The Intelligent Appointment Management component includes the option to select a custom screen flow to use for Appointment Guidance.")