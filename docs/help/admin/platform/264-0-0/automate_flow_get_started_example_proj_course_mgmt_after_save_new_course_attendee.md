---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d3df9a5f55eb9ee18a41c92d3a14c43701e21c9540da49a78491209ce95aa03
title: Create an After-Save Record-Triggered Flow for Course Attendee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8465ec7b30cc4bbdfe2c18d86d02e16d301c6f5302565c9b30e17c94ab6306
description: Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create an After-Save Record-Triggered Flow for Course Attendee

Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d280685e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee__d5218e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280685e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280685e59 ">Manage Flow</td>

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
    2. For Trigger the Flow When, select **A record is created**.
    3. For Optimize the Flow for, select **Actions and Related Records**.
4. Get all records with the same course delivery as the new record with a Get Records element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Get Records**.
        
        The Get Records panel opens.
    2. For Label, enter Get All Attendees in Course Delivery.
        
        The API name auto-fills.
    3. For Description, enter Gets all course attendee records with the same course delivery record ID as the triggering record. Stores the results in the Course Attendees from Get All Attendees in Course Delivery record collection.
    4. For Object, select **Course Attendee**.
    5. For Field, select **Course Delivery**.
    6. For Operator, select **Equals**.
    7. For Value, select **Triggering Course\_Attendee\_\_c > Course Delivery > Record ID**.
    8. For How Many Records to Store, select **All records**.
5. Add a variable to store a count of how many records the Get Records element returned.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Variable**.
    3. For API Name, enter AttendeeCount.
    4. For Description, enter Stores the number of attendees for the course delivery of the triggering record.
    5. For Data Type, select **Number**.
    6. For Decimal Places, enter 0.
    7. Click **Done**.
6. Store the number of course attendee records for the course in the AttendeeCount variable with an Assignment element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Assignment**.
        
        The Assignment panel opens.
    2. For Label, enter Set AttendeeCount Variable.
        
        The API name auto-fills.
    3. For Description, enter Sets the value of the AttendeeCount variable to the number of records returned by Get All Attendees in Course Delivery.
    4. For Variable, select **AttendeeCount**.
    5. For Operator, select **Equals Count**.
    6. For Value, select **Course Attendees from Get All Attendees in Course Delivery**.
7. Determine whether the class has available seats remaining, is fulled enrolled, or has a waitlist with a Decision element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter What is Course Delivery Status?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether the course delivery is full and has a waitlist, is full but has no waitlist, or still has seats available.
    4. For Select Decision Logic, select **Define Manually (Default)**.
    5. For Outcome Label, enter Has Waitlist.
    6. For Outcome API Name, enter HasWaitlist.
    7. For Resource, select **AttendeeCount**.
    8. For Operator, select **Greater Than**.
    9. For Value, select **Triggering Course\_Attendee\_\_c > Course Delivery > Maximum Attendees**.
    10. In Outcome Order, click ![Add outcome button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/decision_element_add_outcome_button.png).
        
        A new outcome is added after the Has Waitlist outcome.
    11. For Outcome Label, enter Full.
    12. For Outcome API Name, enter IsFull.
    13. For Resource, select **AttendeeCount**.
    14. For Operator, select **Equals**.
    15. For Value, select **Triggering Course\_Attendee\_\_c > Course Delivery > Maximum Attendees**.
    16. Under Outcome Order, select **Default Outcome**.
    17. For Label enter Has Available Seats.
8. Add a text template to store the subject of the email to sent to the course attendee.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Text Template**.
    3. For API Name, enter EmailSubjectTextTemplate.
    4. For Description, enter Generates the subject for the course attendee email that includes the status and the course name.
    5. Under Body, for the dropdown, select **View as Plain Text** .
    6. For Body, enter Your status for {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name}: {!$Record.Status\_\_c}.
        
        To add a merge field like Status\_\_c to the text template, click **Insert a resource**, and then select the relevant resource.
    7. Click **Done**.
9. If the class has more attendees than the maximum students, notify the course attendee that they’ve been added to the waitlist with a Send Email Action element.
    1. In the Has Waitlist path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then search for and select **Send Email**.
        
        The Send Email panel opens.
    2. For Label, enter Email Waitlist Confirmation to Course Attendee.
        
        The API name auto-fills.
    3. For Description, enter Emails the triggering course attendee that they’ve been added to the waitlist for the course delivery.
    4. For Recipient Addresses, select **Triggering Course\_Attendee > Attendee > Email**.
    5. For Subject, select **EmailSubjectTextTemplate**.
    6. For the first paragraph of Body, enter Hi {!$Record.AttendeeId\_\_r.FirstName} {!$Record.AttendeeId\_\_r.LastName}, and then press Enter twice.
    7. For the second paragraph of Body, enter Thank you for your interest in the {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name} class on {!$Record.CourseDeliveryId\_\_r.Start\_Date\_\_c}. and then press Enter twice.
    8. For the third paragraph of Body, enter This class is currently full, so we have added you to the class waitlist. If a seat becomes available and you're next on the waitlist, we'll automatically enroll you in the class. If this happens, we'll immediately email you again with a course confirmation code. and then press Enter twice.
    9. For the fourth paragraph of Body, enter To find alternative sessions of {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name}, please explore our website. and then press Enter twice.
    10. For the fifth paragraph of Body, enter Best Regards, and then press Enter twice.
    11. For the sixth paragraph of Body: enter {!$Record.CourseDeliveryId\_\_r.Owner:User.FirstName} {!$Record.CourseDeliveryId\_\_r.Owner:User.LastName} and then press Enter.
    12. For the final line of Body, enter Course Scheduler.
    13. For Rich-Text-Formatted Body, select **True**.
10. If the class is full but has no waitlist, set the course delivery status to Full with an Update Records element.
    1. In the Full path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Update Related Records**.
        
        The Update Records panel opens.
    2. For Label, enter Set Course Delivery Status to Full.
        
        The API name auto-fills.
    3. For Description, enter Sets the Status field of the course delivery record associated with the triggering record to Full.
    4. For How to Find Records to Update and Set Their Values, select **Update records related to the course attendee record that triggered the flow**.
    5. For Record Related to Course Attendee, select **Triggering Course\_Attendee > Course Delivery**.
    6. For Field, select **Status**.
    7. For Value, select **Full**.
11. Email the instructor that the class is full with a Send Email Action element.
    1. In the Full path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then search for and select **Send Email**.
        
        The Send Email panel opens.
    2. For Label, enter Email Instructor.
        
        The API name auto-fills.
    3. For Description, enter Sends an email to the instructor, notifying them that the course is full and asking for availability to teach another session of the same course.
    4. For Recipient Addresses, select **Triggering Course\_Attendee > Course Delivery > Instructor > Email**.
    5. For Subject, enter Your course has reached capacity.
    6. For the first paragraph of Body, enter Hi {!$Record.CourseDeliveryId\_\_r.InstructorId\_\_r.FirstName} {!$Record.CourseDeliveryId\_\_r.InstructorId\_\_r.LastName}, and then press Enter twice.
    7. For the second paragraph of Body, enter The {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name} that you're teaching on {!$Record.CourseDeliveryId\_\_r.Start\_Date\_\_c} is now at capacity. To help us plan future course offerings, please let us know when you can lead another session. and then press Enter twice.
    8. For the third paragraph of Body, enter Best Regards, and then press Enter twice.
    9. For the fourth paragraph of Body, enter {!$Record.CourseDeliveryId\_\_r.Owner:User.FirstName} {!$Record.CourseDeliveryId\_\_r.Owner:User.LastName} and then press Enter.
    10. For the final line of Body, enter Course Scheduler.
    11. For Rich-Text-Formatted Body, select **True**.
12. Email the enrolled course attendee a class confirmation code with a Send Email Action element.
    1. After the Email Instructor element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then search for and select **Send Email**.
        
        The Send Email panel opens.
    2. For Label, enter Email Class Confirmation to Course Attendee.
        
        The API name auto-fills.
    3. For Description, enter Emails the triggering course attendee a course confirmation code.
    4. For Recipient Addresses, select **Triggering Course\_Attendee > Attendee > Email**.
    5. For Subject, select **EmailSubjectTextTemplate**.
    6. For the first paragraph of Body, enter Hi {!$Record.AttendeeId\_\_r.FirstName} {!$Record.AttendeeId\_\_r.LastName}, and then press Enter twice.
    7. For the second paragraph of Body, enter Thank you for enrolling in the {!$Record.CourseDeliveryId\_\_r.CourseId\_\_r.Name} class on {!$Record.CourseDeliveryId\_\_r.Start\_Date\_\_c}. Your course confirmation code is {!$Record.Confirmation\_Code\_\_c}. and then press Enter twice.
    8. For the third paragraph of Body, enter Best Regards, and then press Enter twice.
    9. For the fourth paragraph of Body, enter {!$Record.CourseDeliveryId\_\_r.Owner:User.FirstName} {!$Record.CourseDeliveryId\_\_r.Owner:User.LastName} and then press Enter.
    10. For the final line of Body, enter Course Scheduler.
    11. For Rich-Text-Formatted Body, select **True**.
13. Connect the Has Available Seats path to the Email Class Confirmation to Course Attendee element.
    1. In the Has Available Seats path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Connect to element**.
    2. Select the **Email Class Confirmation to Course Attendee** element.
        
        The Has Available Seats path is now connected to the Email Class Confirmation to Course Attendee element.
14. Save the record-triggered flow.
    
    1. Click **Save**.
    2. For Flow Label, enter Set Course Delivery Status and Send Emails.
        
        The Flow API Name auto-fills.
    3. For Description, enter Manages course delivery status and emails to course attendees after a new course attendee is created.
    4. Click **Save**.
    
    ![The completed after-save record-triggered flow for new course attendee records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/proj_course_mgmt_send_emails_after_save_flow.png)

Previous Step: [Create After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5 "Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.")

Next Step: [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")

#### See Also

- [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.")
- [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with.")
- [Create a Custom Object to Store Course Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_object.htm&release=264.0.0&type=5 "Create an object that stores information about a course like the description, start date, and whether it can be scheduled.")
- [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")
- [Create a Custom Object to Store Course Attendee Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.htm&release=264.0.0&type=5 "Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.")
- [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")
- [Create After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5 "Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.")
- [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")
- [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5 "Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.")
- [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")
- [Create a Button to Launch the Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_launch_button.htm&release=264.0.0&type=5 "Create an action button on the account object. Reps click the button on an account record page to start the screen flow and register an attendee from that account for a course.")