---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7bfba898faf3991011a330b8adad20a3ecfa0cd2c06fc93a45b991b885ea942
title: Create an After-Save Record-Triggered Flow for Changed Course Attendees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6749c3b3dff1d6a1e49e3037545d1ca918431e894b874b1abb667527ca5a13ca
description: Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create an After-Save Record-Triggered Flow for Changed Course Attendees

Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d348638e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow__d5877e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d348638e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d348638e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important To send email from Salesforce, the Send Email action in Salesforce Flow requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

This sample flow works in conjunction with the other sample flows in [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.").

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    1. From the Automation app, click **New**. Select **Triggered Automations**, and then select **Record-Triggered Flow**.
    2. From Setup, click **New Flow**, select **Triggered Automations**, and then select **Record-Triggered Flow**.
    
    The Configure Start panel opens.
3. Configure the Start element.
    1. On the Configure Start panel, for Object, select **Course Attendee**.
    2. For Trigger the Flow When, select **A record is updated**.
    3. For Condition Requirement, select **All Conditions Are Met (AND)**.
    4. For Field, select **Status**.
    5. For Operator, select **Equals**.
    6. For Value, select **Canceled**.
    7. For When to Run the Flow for Updated Records, select **Only when a record is updated to meet the condition requirements**.
    8. For Optimize the Flow for, select **Actions and Related Records**.
4. Add a text template to store the subject of the email to sent to the triggering course attendee.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Text Template**.
    3. For API Name, enter TriggeringAttendeeEmailSubjectTextTemplate.
    4. For Description, enter Generates the subject for the canceling course attendee email that includes the status and the course name.
    5. Under Body, for the dropdown, select **View as Plain Text** .
    6. For Body, enter Your status for {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name}: {!$Record.Status\_\_c}.
        
        To insert merge fields like {!$Record.Status\_\_C}, click
        
        **Insert a resource** and select the field or resource to add.
    7. Click **Done**.
5. Email the triggering course attendee a cancellation confirmation with a Send Email Action element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then search for and select **Send Email**.
        
        The Send Email panel opens.
    2. For Label, enter Email Cancellation Notice to Triggering Course Attendee.
        
        The API Name auto-fills.
    3. For Description, enter Emails the triggering course attendee that their enrollment in the course was canceled.
    4. For Recipient Addresses, select **Triggering Course\_Attendee > Attendee > Email**.
    5. For Subject, select **TriggeringAttendeeEmailSubjectTextTemplate**.
    6. For the first paragraph of Body, enter Hi {!$Record.StudentId\_\_r.FirstName} {!$Record.StudentId\_\_r.LastName}, and then press Enter twice.
    7. For the second paragraph of Body, enter We've canceled your enrollment in the {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name} class on {!$Record.CourseDeliveryId\_\_r.Start\_Date\_\_c}. and then press Enter twice.
    8. For the third paragraph of Body, enter To find alternative sessions of {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name} or to enroll in other classes, please explore our website.
    9. For the fourth paragraph of Body, enter Best Regards, and then press Enter twice.
    10. For the fifth paragraph of Body: enter {!$Record.CourseDeliveryId\_\_r.Owner:User.FirstName} {!$Record.CourseDeliveryId\_\_r.Owner:User.LastName} and then press Enter.
    11. For the final line of Body, enter Course Scheduler.
    12. For Rich-Text-Formatted Body, select **True**.
6. Determine if the triggering course attendee was enrolled with a Decision element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Was Canceled Attendee Enrolled?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether the previous status of the triggering record was Enrolled.
    4. For Decision Logic, select **Manually Set Conditions**.
    5. For Outcome Label, enter Yes.
    6. For Outcome API Name, enter WasEnrolled.
    7. For Resource, select **Prior Values of Triggering Course\_Attendee\_\_c > Status**.
    8. For Operator, select **Equals**.
    9. For Value, select **Enrolled**.
    10. Under Outcome Order, select **Default Outcome**.
    11. For Label enter No.
7. If the canceling course attendee’s status was waitlisted, end the flow.
    1. In the No path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **End**.
        
        The last element in the No path is an End element.
8. If the canceling course attendee was enrolled, get all course attendees that are waitlisted for the related course delivery with a Get Records element.
    1. In the Yes path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Get Records**.
        
        The Get Records panel opens.
    2. For Label, enter Get First Waitlisted Course Attendee.
        
        The API name auto-fills.
    3. For Description, enter Gets the course attendee who signed up for the same course as the triggering course attendee and has been on the waitlist the longest. Stores the results in the Course Attendee from Get First Waitlisted Course Attendee record variable.
    4. For Object, select **Course Attendee**.
    5. For Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **Course Delivery**.
    7. For Operator, select **Equals**.
    8. For Value, select **Triggering Course\_Attendee\_\_c > Course Delivery > Record ID**.
    9. Click **\+ Add Condition**.
        
        A second filter condition is added to the Get Records element.
    10. For Field, select **Status**.
    11. For Operator, select **Equals**.
    12. For Value, select **Waitlisted**.
    13. For Sort Order, select **Ascending**.
    14. For Sort By, select **Waitlisted\_On\_\_c**.
    15. For How Many Records to Store, select **Only the first record**.
9. Determine whether the related course delivery has a waitlisted course attendee with a Decision element.
    1. After the Get First Waitlisted Course Attendee element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Is Anyone Waitlisted?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether a waitlisted course attendee was returned by Get First Waitlisted Course Attendee.
    4. For Decision Logic, select **Manually Set Conditions**.
    5. For Outcome Label, enter Yes.
    6. For Outcome API Name, enter HasWaitlist.
    7. For Resource, select **Course Attendee from Get First Waitlisted Course Attendee**.
    8. For Operator, select **Is Null**.
    9. For Value, select **False**.
    10. Under Outcome Order, select **Default Outcome**.
    11. For Label enter No.
10. Create a formula to generate a course confirmation code.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Formula**.
    3. For API Name, enter CourseConfirmationCode.
    4. For Description, enter Generates a course confirmation code that contains the last name of the course attendee, the month, day, and year of the course delivery and the first 10 characters of the course name.
    5. For Data Type, select **Text**.
    6. For Formula, enter this text: `"CRC–" & {!$Record.AttendeeId__r.LastName} & "–" & TEXT(MONTH(TODAY())) & "–" & TEXT(DAY(TODAY())) & "–" & TEXT(YEAR(TODAY())) & "–" & LEFT({!$Record.CourseDeliveryId__r.CourseId__r.Name}, 10)`
    7. Click **Check Syntax**.
        
        If you followed the steps from [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with."), the formula is valid.
    8. Click **Done**.
11. If there is a course attendee waitlisted for the course delivery associated with the triggering course attendee record, update the waitlisted course attendee status to enrolled with an Update Records element.
    1. In the Yes path of the Is Anyone Waitlisted? element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Update Records**.
        
        The Update Records panel opens.
    2. For Label, enter Update Course Attendee Status to Enrolled.
        
        The API name auto-fills.
    3. For Description, enter Updates the course attendee with a record ID that matches the record ID of the Get First Waitlisted Course Attendee to Enrolled.
    4. For How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually**.
    5. For Object, select **Course Attendee** .
    6. For Condition Requirements, select **All Conditions Are Met (AND)**.
    7. For Field, select **Record Id**.
    8. For Operator, select **Equals**.
    9. For Value, select **Course Attendee from Get First Waitlisted Course Attendee > Record ID**.
    10. Under Set Field Values for the Course Attendee Records, for Field, select**Status**.
    11. For Value, select **Enrolled.**
    12. Click **\+ Add Field**.
        
        A second field is added under Set Field Values for the Course Attendee.
    13. For Field, select **Confirmation Code**.
    14. For Value, select **CourseConfirmationCode**.
12. Get the updated record values for the newly enrolled course attendee with a Get Records element.
    1. After the Update Course Attendee Status to Enrolled element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Get Records**.
        
        The Get Records panel opens.
    2. For Label, enter Get Updated Course Attendee.
        
        The API name auto-fills.
    3. For Description, enter Gets the latest field values for the newly enrolled course attendee. Stores the results in the Course Attendee from Get Updated Course Attendee record variable.
    4. For Object, select **Course Attendee**.
    5. For Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **Record ID**.
    7. For Operator, select **Equals**.
    8. For Value, select **Course Attendee from Get First Waitlisted Course Attendee > Record ID**.
    9. For How Many Records to Store, select **Only the first record**.
13. Add a second text template to store the subject of the email to sent to the updated course attendee that’s status is now enrolled.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Text Template**.
    3. For API Name, enter WaitlistedAttendeeEmailSubjectTextTemplate.
    4. For Description, enter Generates the subject for the newly enrolled course attendee email that includes the status and the course name.
    5. Under Body, for the dropdown, select **View as Plain Text** .
    6. For Body, enter Your status for {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name}: {!Get Updated Course Attendee.Status\_\_c}.
    7. Click **Done**.
14. Notify the waitlisted course attendee that they’re enrolled and include a confirmation code with a Send Email Action element.
    1. After the Update Course Attendee Status to Enrolled element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then search for and select **Send Email**.
        
        The Send Email panel opens.
    2. For Label, enter Email Course Confirmation to Course Attendee.
        
        The API name auto-fills.
    3. For Description, enter Emails the course attendee that’s been enrolled in the course delivery a course confirmation.
    4. For Recipient Addresses, select **Course Attendee from Get First Waitlisted Course Attendee > Attendee > Email**.
    5. For Subject, select **WaitlistedAttendeeEmailSubjectTextTemplate**.
    6. For the first paragraph of Body, enter Hi {!Get Updated Course Attendee.AttendeeId\_\_r.FirstName}{!Get Updated Course Attendee.AttendeeId\_\_r.LastName}, and then press Enter twice.
    7. For the second paragraph of Body, enter We've enrolled you in the {!Get Updated Course Attendee.CourseDeliveryId\_\_r.CourseId\_\_r.Name} class on {!Get Updated Course Attendee.CourseDeliveryId\_\_r.Start\_Date\_\_c}. Your course confirmation code is {!Get Updated Course Attendee.Confirmation\_Code\_\_c}. and then press Enter twice.
    8. For the third paragraph of Body, enter Best Regards, and then press Enter twice.
    9. For the fourth paragraph of Body: enter {!Get Updated Course Attendee.CourseDeliveryId\_\_r.Owner:User.FirstName} {!Get Updated Course Attendee.CourseDeliveryId\_\_r.Owner:User.LastName} and then press Enter.
    10. For the final line of Body, enter Course Scheduler.
    11. For Rich-Text-Formatted Body, select **True**.
15. Determine whether a course delivery without waitlisted course attendees has a status of Full with a Decision element.
    1. In the No path of the Is Anyone Waitlisted? element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Is Course Full?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether the course’s delivery status is Full.
    4. For Decision Logic, select **Manually Set Conditions**.
    5. For Outcome Label, enter Yes.
    6. For Outcome API Name, enter IsFull.
    7. For Resource, select **Triggering Course\_Attendee > Course Delivery > Status**.
    8. For Operator, select **Equals**.
    9. For Value, select **Full**.
    10. Under Outcome Order, select **Default Outcome**.
    11. For Label enter No.
16. If the course delivery status is set to Full, set the course delivery status to Scheduled with an Update Records element.
    1. In the Yes path of the Is Course Full element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Update Related Records**.
        
        The Update Records panel opens.
    2. For Label, enter Set Course Delivery Status to Full.
        
        The API name auto-fills.
    3. For Description, enter Sets the status of the course delivery that's no longer full (because the triggering course attendee canceled) to Scheduled.
    4. For How to Find Records to Update and Set Their Values, select **Update records related to the course attendee record that triggered the flow**.
    5. For Records Related to Course Attendee, select **Triggering Course\_Attendee\_\_c > Course Delivery**
    6. For Field, select **Status**.
    7. For Value, select **Scheduled**.
17. Save the record-triggered flow.
    
    1. Click **Save**.
    2. For Flow Label, enter Manage Course Attendee Cancellations.
        
        The Flow API Name auto-fills.
    3. For Description, enter Manages course delivery status and emails to course attendees after a course attendee cancels.
    4. Click **Save**.
    
    ![The after-save record-triggered flow for managing course attendee cancellations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/proj_course_mgmt_cancellation_flow.png)

Previous Step: [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")

Next Step: [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5 "Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.")

#### See Also

- [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.")
- [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with.")
- [Create a Custom Object to Store Course Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_object.htm&release=264.0.0&type=5 "Create an object that stores information about a course like the description, start date, and whether it can be scheduled.")
- [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")
- [Create a Custom Object to Store Course Attendee Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.htm&release=264.0.0&type=5 "Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.")
- [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")
- [Create After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5 "Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.")
- [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")
- [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5 "Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.")
- [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")
- [Create a Button to Launch the Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_launch_button.htm&release=264.0.0&type=5 "Create an action button on the account object. Reps click the button on an account record page to start the screen flow and register an attendee from that account for a course.")