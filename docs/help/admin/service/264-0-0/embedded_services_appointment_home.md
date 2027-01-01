---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 479f21bef3a8bfa54279cc5a564e5e254ec3f739a40a7106bfb61f6c7c4120ed
title: Set Up Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/embedded_services_appointment_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.embedded_services_appointment_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef72c35acd0ee212b8c2514d8de5d2ed2bbca10e83b18b5e841038f66ce00cab
description: Appointment Management gives your users an easy way to schedule, modify, and cancel appointments. The experience is powered by Flow Builder. You craft the perfect interaction and decide when and how to create related records like work orders.
products:
  - Service Cloud
release: "264"
---
# Set Up Appointment Management

Appointment Management gives your users an easy way to schedule, modify, and cancel appointments. The experience is powered by Flow Builder. You craft the perfect interaction and decide when and how to create related records like work orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9931e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9931e55 ">To configure the Field Service managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9931e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9931e55 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9931e55 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Embedded Appointment Management is also scheduled for retirement on June 17, 2025. You can continue using this product until then. After the retirement, use an Experience Cloud site to create and embed preexisting flows.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Enable Field Service and install the latest version of the Field Service managed package before setting up Appointment Management.

1. Update your Field Service permission sets.
    1. In the Field Service Admin app, on the Field Service Settings tab, Click **Permission Sets**.
    2. Ensure that the FSL Self Service permission set is up to date.
        
        If you don’t have the FSL Self Service permission set in the Field Service managed package, you don’t have the latest version.
    3. Give users the self-service permission set that comes with the Field Service package.
2. Create a scheduling flow with actions for your users to follow. You can create separate flows to book a new appointment, modify an existing appointment, or cancel an upcoming appointment.
    
    For a new appointment flow:
    
    1. Collect details from your users for a Work Order and Service Appointment and query the [getSlots method](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/apex_class_FSL_AppointmentBookingService.htm) in the [Field Service Managed Package](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mp_intro.htm). Use an Apex class to query the method.
    2. For your query, you need the Service Appointment ID, the Scheduling Policy ID, and the Operating Hours ID.
    3. Serialize getSlots results into a JSON string and pass that as an input to the Appointment Scheduling Flows component to display the available slots for your user to select.
    4. With the user selected slot, attempt to book a new appointment by using the [ScheduleService.Schedule method](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/apex_class_FSL_ScheduleService.htm) in the Field Service Managed Package. Record any success or failure messages returned from the method and add a loop in your flow to retry booking or display an error message.
    5. Save the flow as Embedded Appointment Management Flow type and Activate it. Use the flow in step 6.g.
3. For a modify appointment flow:
    1. The Embedded Service application passes a service appointment ID to your modify appointment flow.
    2. With the ID, look up the existing service appointment record. Add logic in your flow to modify details like the description or the time for the appointment by accepting relevant information from the user.
    3. You can again use the getSlots method with the Appointment Scheduling component to let your users pick a new time.
    4. Save the flow as Embedded Appointment Management Flow type and Activate it. Use the flow in step 6.g.
4. For a cancel appointment flow:
    1. The Embedded Service application again passes a service appointment ID to your cancel appointment flow.
    2. Using the ID, look up the service appointment record and set its Status to Canceled to cancel the appointment.
    3. Save the flow as Embedded Appointment Management Flow type and Activate it. Use the flow in step 6.g.
5. To create and configure a connected app, follow the [Connected Apps](https://help.salesforce.com/articleView?id=connected_app_overview.htm&language=en_US) instructions. For authentication, use the [Authenticate Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm&language=en_US) help.
6. Create and configure an Embedded Service deployment.
    1. From Setup, in the Quick Find box, enter Embedded Service, then select **Embedded Service Deployments** and click **New Deployment**.
    2. Choose **Appointment Management** as your conversation type and **Next**.
        
        ![A screenshot for a new deployment with the Appointment Management type selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/embedded_appt_type.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
        
        Note If you don't see the selection, Appointment Booking isn't enabled.
    3. On the New Embedded Service Deployment panel, in Embedded Service Deployment Name enter your appointment booking name.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
        
        Note The deployment is shown in a list on the Embedded Service page. If you have several deployments, use a descriptive name so it’s easy to distinguish each one.
    4. The API Name field is automatically populated.
    5. Under Site Endpoint, select the site you want to use and save your changes.
    6. In Embedded Service Deployment Settings, click **Start** next to the Appointment Management settings.
    7. Optionally, select **Let Customers Schedule New Appointments** and **Let Customers View Their Appointments** on the Appointment Management Settings page. Save your changes.
    8. In the Scheduling flows section, click **Edit**.
    9. To set the flows, use the new versions you created in the previous steps for New Appointment, Modify Appointment, and Cancel Appointment.
    10. For authorization with an Experience site login, see [Connected Apps.](https://help.salesforce.com/articleView?id=connected_app_overview.htm&language=en_US) Refer to [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm&language=en_US) for custom login methods.
    11. To customize the images used in the flow, click **Edit** under Additional Branding. Enter your Logo Image URL.
    12. To go back to the Deployment home, click **APPOINTMENT\_BOOKING** at the top of the page.
    13. To activate the embedded service, click the slider to **Deployment header**.
    14. Click **Get Code** next to embedded code snippets.
    15. On the Embedded Service Code Snippets page, click **Copy to Clipboard**, save the code snippets for later, and click **Done**.
7. Create a Cross-Origin Resource Sharing (CORS) record.
    
    1. From Setup, in the Quick Find box, enter CORS, then select **CORS** and click **New**.
    2. Enter the correct URL domain of the site where you place the embedded service, https://MyDomainName.my.site.com, and save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note To access or view appointments with Appointment Management, the user must have a Customer Community User profile with the FSL Self Service permissions set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note Appointment Management can also be set up with Lightning Scheduler. See the [Set Up Scheduling for Authenticated External Users](https://help.salesforce.com/articleView?id=ls_inbound_overview.htm&language=en_US) instructions first to meet any prerequisites before following the previous steps. [Add Inbound Flows to a Website](https://help.salesforce.com/articleView?id=ls_set_up_inbound.htm&language=en_US) provides more background.