---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca8cc44f08d15b104554ef3cc43c176a3aa70e96f56cbd1f695b6e09233aa7af
title: Set Up Appointment Assistant Self-Service Scheduling for New Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_sss_new_appointments_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_sss_new_appointments_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b25a8b46d7b8e42ac8f6323caaccb84c35799e28e41c4dee83b64ab8f4a7722
description: Let your customers book their own appointments.
products:
  - Field Service
release: "264"
---
# Set Up Appointment Assistant Self-Service Scheduling for New Appointments

Let your customers book their own appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17975e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">To create a messaging component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17975e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Interactive Messaging Components](https://help.salesforce.com/articleView?id=service.messaging_components_parent.htm&language=en_US)

## Step 1: Create a Messaging Component for the Self-Service Scheduling Flow for New Appointments

Create a messaging component for the message sent to customers with the verification code.

1. From Setup, in the Quick Find box, enter Messaging, and then select **Messaging Components**.
2. Click **New Component**.
3. Click **Notification**, and then click **Next**.
4. Enter the plain text version of your automated message, using merge fields to add information like the customer’s name or appointment. Make sure to include the placeholder for the verification code. For example:
    
    Your access code is: {!Contact.CustomField\_\_c}. To book your appointment, we must confirm that this is you. Enter the code to continue.
5. Click **Next**.
6. Enter a name and description for your component. For example, Verification.
7. Click **Done**. The Messaging Component Builder opens.
8. In the left sidebar, click **Parameters**.
9. In the Custom Parameters section, click **New**.
10. Configure the verification code parameter, using a custom field on the Contact object or an existing field that holds a 6-digit code.
    
    - Name—A label for the parameter. For example, Verification Code.
    - API Name—CustomField\_\_c
    - Type—**Text**
    - Object Type—**Contact**
11. Click **Save**.
12. (Optional) In the left sidebar, click **Text** to further customize the plain text version of your automated message.
13. Save your changes.

## Step 2: Set Up the Self-Service Scheduling Authentication Flow

Determine the details of the authentication flow that is connected to the main flow that lets your customers book new appointments.

Watch the video to see how to determine the details of the authentication flow that is connected to the main flow that lets your customers book new appointments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The section of the video about how to send an SMS is out of date. Follow the written instructions in this topic instead.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important The authentication flow is required for Self-Service Scheduling. Keep the authentication step in the Self-Service Scheduling flow for new appointments. If you remove the authentication step, customers can't retrieve available appointment slots.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Open the Self-Service Scheduling Authentication template.
3. Click **Save As** and create your own version of the flow based on the template.
4. To use the email channel for authentication:
    1. To modify the default text of the email, open the EmailSubject and EmailBody variables and modify the text as needed.
    2. In the Get Records element, enter your organization-wide email address as the value of the DisplayName field.
        
        ![Value field in Get Records element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_sss_email.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note To find the required email address, from Setup, in the Quick Find box, enter Email, and then select **Organization-Wide Addresses**. If the address isn’t set up, see [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US).
5. To use the SMS channel for authentication, add the Update Records component.
    1. To add an element to the flow, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/flow_plus_icon.png).
    2. Under Data, select **Update Records**.
    3. Enter a name for the label. API Name is populated based on the label name.
    4. Under How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually**.
    5. Under Update Records of This Object Type, for Object, select **Contact**.
    6. To check if the user is new or an existing contact based on the mobile phone number that they entered, under Filter Contact Records, enter the match criteria.
        
        - For Condition Requirements, select **All Conditions Are Met (AND)**.
        - For Field, enter MobilePhone.
        - For Operator, select **Equals**.
        - For Value, select **MobilePhoneNumber**.
    7. Under Set Field Values for the Contact Records:
        
        - For Field, select the same field that you used in the messaging component to hold the 6-digit code.
        - For Value, select **AccessCode**.
    8. Click **Done**.
6. To enable sending an SMS, add the Send Conversation Messages action.
    1. Add a collection variable for the Messaging User object. This collection variable is populated with a list of messaging user record IDs based on your criteria. For example, you can configure your flow to send an automated message to a subset of messaging users based on channel and consent status.
    2. Add an action to the canvas. The New Action window opens.
    3. Select the **Send Conversation Messages** action and complete the fields.
        
        - In **Messaging Users**, select the collection variable that you created.
        - In **Messaging Component**, select your new messaging component. Make sure that the component status is Active on the Messaging Components page in Setup.
        - Select **Any Time** for when to send the message.
        - Select **Yes**, apply Messaging End User settings for end user’s consent preferences.
        - In **Session Longevity**, select **Yes, End Session Immediately** if the end user doesn’t need to respond in this messaging session.
        
        You can use values from earlier in a flow to set inputs for the message. If the action fields don’t contain valid inputs, the flow fails.
    4. Click **Done**. We recommend not making any other changes to this flow.
7. Save and activate the flow.
8. Control the access to the flow.
    1. From Flows, click the arrow next to your flow, and select **Edit Access**.
    2. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
    3. Add the required profiles.
    4. Save your changes.
9. From the guest user profile, enable access to the flows.
    1. Go to Enabled Flow Access, and click **Edit**.
    2. Add your Self-Service Scheduling flows to the enabled flows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To control user permissions to run flows, see [How Does Flow Security Work?](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US)

## Step 3: Set Up the Self-Service Scheduling Flow

Configure the details of the main flow that lets your customers book new appointments.

Watch the video to see how to configure the details of the main flow that lets your customers book new appointments.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Open the Self-Service Scheduling template.
3. To create your own version of the flow based on the template, click **Save As**, and add the required details.
4. Use the flow as is, or modify your version according to your needs. You can modify these settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Don’t modify fields marked as Locked.
    
    - Authentication Channel component
        - Authenticate by Email and Authenticate by Mobile Phone: If you want to provide only one authentication method, set one of these settings to false.
        - Authentication Flow: Enter the developer name of the Self-Service Scheduling Authentication flow that you created.
    - Authentication component
        - Minutes Until Resend is Available: Specify the number of minutes after customers open the web page when they can request another access code.
    - Get Work Types component: Filter the work types presented to your customers.
    - Get Operating Hours component: Enter the name of the required Operating Hours record.
    - Get Scheduling Policy component: Enter the name of the Scheduling Policy record that defines the length of the appointment slots.
    - Work Types component
        - Work Type Details: Enter the API name of the field that stores the work type details. The default is Description.
        - Work Type Title: Enter the API name of the field that stores the work type title. The default is Name.
    - Location component
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note You can manage service appointment assignments to territories with [polygons](https://help.salesforce.com/s/articleView?id=service.pfs_map_polygons_enable.htm&type=5&language=en_US) or by adding another screen to the flow that includes the territory record.
        
        - Show Current Location Button: Let customers set their geolocation when they tap Use My Current Location.
    - Appointment Selection component
        - Scheduling Horizon Units and Number of Scheduling Horizon Units: Shows customers a scheduling calendar based on your specification of the number of days, weeks, or months. The slots available for selection range from the earliest start permitted to the earliest end date. The end date is either the due date or the end of the scheduling horizon, whichever one is earlier.
        - Show Exact Appointment Times: To show exact appointment times, enter true. To show arrival windows, enter false. Make sure to enter the same value in the Summary component.
        - Service Territory ID: Leave blank if you use polygons or other automatic flows to assign service territories. If your Self-Service Scheduling flow includes service territory selection, enter a service territory ID.
    - Summary component
        - Show Exact Appointment Times: To show exact appointment times, enter true. To show arrival windows, enter false. Make sure to enter the same value in the Appointment Selection component.
        - Work Order ID: The record ID that’s updated and scheduled. If the Auto-Create Service Appointment setting is selected, a service appointment is created. If the setting is deselected, to create a service appointment for the work order, add a Create Record action to the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note A default page title is provided with the package for each Lightning web component. If you want to replace the default with your own text, enter it in the Page Title field in each component.
5. Save and activate the flow.
6. Control the access to the flow.
    1. From Flows, click the arrow next to your flow and select **Edit Access**.
    2. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
    3. Add the required profiles.
    4. Save your changes.
7. Add the flow to your Experience Builder site.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. In the row for your site, click **Builder**.
    3. In Experience Builder, click **Components** ![Components button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_4_components_button.png).
    4. From Process Automation, drag the Flow component onto the site.
    5. To open the settings panel, click anywhere in the component.
    6. In Flow, select your Self-Service Scheduling flow.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note To eliminate the border that appears around the flow, in Theme, click the arrow in the top right and select **Edit CSS**. In the Override CSS window, click **Use Overrides**. Then, in the Edit CSS window, enter this code:
        
        ```
        .slds-p-horizontal—medium{
        margin: 0;
        padding: 0;
        }
        .comm-layout-column{
        margin: 0 !important;
        padding: 4px !important;
        }
        .forceCommunityFlowCommunity{
        border: none !important;
        }
        ```
    7. Publish the site.
8. From the guest user profile, enable access to the flows.
    1. Go to Enabled Flow Access, and click **Edit**.
    2. Add your Self-Service Scheduling flows to the enabled flows.

## Step 4: Enable Complex Work for New Appointments

If you’re using Enhanced Scheduling and Optimization, you can let users create appointments with scheduling dependencies with Appointment Assistant Self-Service Scheduling. Appointment Assistant Self-Service Scheduling supports complex work only if you’re using Enhanced Scheduling and Optimization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note When using complex work, it’s possible that the **Maximum days to get candidates or to book an appointment** option in Field Service Settings can minimize the number of days that the user gets slots for. See [Known Issue](https://issues.salesforce.com/issue/a028c00000zKoXSAA0/fsl-getabslots-api-retrieves-slots-while-ignoring-duedate).

1. Create a sharing rule to give guest users access to the required service appointments.
    
    To minimize what guest users can access, only share service appointments used for Appointment Assistant.
    
    1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
    2. For manage sharing settings, select **Service Appointments**.
    3. Under Sharing Rules, click **New**.
    4. For Rule Type, select **Guest user access, based on criteria**.
    5. Enter the sharing criteria. For example, enter this criteria.
        
        Field: Status
        
        Operator: not equal to
        
        Value: Completed
    6. Select to include records owned by high-volume users.
    7. Share the rule with <Your Site Name> Site Guest User.
    8. Save the rule.
2. Create two Apex or flow triggers, one to create the dependent service appointment and the other to create the dependency junction object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example Follow these steps to [create the Apex triggers](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&type=5&language=en_US).

For the dependent service appointment, enter this body text.

```java
trigger aaCreateNewSA on ServiceAppointment (after insert) {
    List<ServiceAppointment> newServiceAppointments = new List<ServiceAppointment>();

    for (ServiceAppointment sa : Trigger.New) {
        if (sa.WorkTypeId == '08qB0000000Ho3bIAC' && sa.ServiceNote != 'temporary for complex work') {
            // Clone the ServiceAppointment
            ServiceAppointment clonedSA = sa.clone(false, true, false, false);
            clonedSA.Id = null; // Ensure Id is null for the insert
            clonedSA.ServiceNote = 'temporary for complex work';
            clonedSA.FSL__GanttIcon__c = sa.Id;
            newServiceAppointments.add(clonedSA);
        }
    }

    if (newServiceAppointments.size() > 0) {
        // Insert cloned ServiceAppointments
        insert newServiceAppointments;
    }
}
```

For the dependency junction object, enter this body text.

```java
trigger aaCreateNewDependency on ServiceAppointment (after update) {
    List<FSL__Time_Dependency__c> newTimeDependencies = new List<FSL__Time_Dependency__c>();

    for (ServiceAppointment sa : Trigger.New) {
        FSL__Time_Dependency__c existingDependency = null;
        try {
            existingDependency = [SELECT Id
                                    FROM FSL__Time_Dependency__c
                                    WHERE FSL__Service_Appointment_1__c =: sa.Id
                                    AND FSL__Service_Appointment_2__c =: sa.FSL__GanttIcon__c];
        } catch (Exception e) {
            if (sa.WorkTypeId == '08q1Q000000koPqQAI' && sa.ServiceNote == 'temporary for complex work') {
                // Create FSL__Time_Dependency__c records to connect the original and cloned ServiceAppointments
                FSL__Time_Dependency__c timeDependency = new FSL__Time_Dependency__c(
                    FSL__Service_Appointment_1__c = sa.Id,
                    FSL__Service_Appointment_2__c = sa.FSL__GanttIcon__c,
                    FSL__Dependency__c = 'Start After Finish'
                );
                newTimeDependencies.add(timeDependency);
            }
        }
    }

    if (newTimeDependencies.size() > 0) {
        // Insert FSL__Time_Dependency__c
        insert newTimeDependencies;
    }

}
```

Keep these considerations in mind when creating the triggers.

- To create the dependent service appointment, the first trigger must be triggered after the service appointment is created.
- The second trigger must be triggered after the first one using a separate trigger. That can be done, for example, by triggering after the service appointment is updated. When retrieving slots from the Appointment Selection LWC, the preexisting update event triggers the Apex trigger. However, to trigger the Apex trigger before scheduling with the Summery LWC, an Update Record must be added after the work order is created. You must also add a screen between the service appointment creation and the update. This breaks up the transactions and enables implementing the sharing rule.
    
    ![Screen and Update Records components in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_sss_new_complex_work.png)
- To verify that the trigger creates only the dependent service appointment and the dependency when a user initiates the process in Appointment Assistant, point the trigger at a specific value. For example, point the trigger at a specific work type or a value in a dedicated field on the service appointment.