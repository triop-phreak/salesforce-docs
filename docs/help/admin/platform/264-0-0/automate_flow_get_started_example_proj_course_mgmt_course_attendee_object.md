---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fce31731a011e1b7fdb583c78f80ea7b2eca6b9c5e35b2ef4627ab671d6c0939
title: Create a Custom Object to Store Course Attendee Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c02a83a09a4ebe3b82e6f21be1eb162fd3acf7d7a8c2a50dc6823c00608f9e60
description: Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Custom Object to Store Course Attendee Information

Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
                <strong>Database.com</strong> editions
              </p>
              <p style="margin-bottom:0;">Managed Packages aren’t available in
                <strong>Database.com</strong>.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d360638e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d360638e90 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d360638e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

This custom object works in conjunction with [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.").

1. Open Object Manager
    - From Setup, click **Object Manager**.
    - From a record or home page, click ![Gear icon indicating Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_setup.png), select **Setup**, and then select **Object Manager**.
2. Create a custom object named Course Attendee.
    1. Click **Create**, and then click **Custom Object**.
    2. For Label, enter Course Attendee and for Plural Label, enter Course Attendees.
    3. Before saving the custom object, under Object Creation Options, select **Launch New Custom Tab Wizard after saving this custom object**.
    4. Click **Save**.
        
        The Tabs screen opens.
    5. For Tab Style, click the magnifying glass and then select a style.
    6. Use default settings and click **Next** until you can save the new object.
    7. Click **Save**.
        
        The object opens in Object Manager.
3. Add a lookup field to the Course Attendee object named Course Delivery.
    1. Select **Fields & Relationships**, and then click **New**.
    2. Select **Lookup Relationship**, and then click **Next**.
    3. For Related To, select **Course Delivery**, and then click **Next**.
    4. For Field Label, enter Course Delivery.
    5. For Field Name, enter CourseDeliveryId
    6. Use the default settings and click **Next** until you can save the field.
    7. Click **Save & New**.
        
        A new custom field window opens.
4. Add a lookup field to the Course Attendee object named Student.
    1. Select **Lookup Relationship**, and then click **Next**.
    2. For Related To, select **Contact** and then click **Next**.
    3. For Field Label, enter Attendee.
    4. For the Field Name, enter AttendeeId.
    5. Use the default settings and click **Next** until you can save the field.
    6. Click **Save & New**.
        
        A new custom field window opens.
5. Add a Boolean field to the Course Attendee object named Paid.
    1. Select **Checkbox**, and then click **Next**.
    2. For Field Label, enter Paid.
    3. Use the default settings and click **Next** until you can save the field.
    4. Click **Save & New**.
        
        A new custom field window opens.
6. Add a text field to the Course Attendee object named Confirmation Code.
    1. Select **Text**, and then click **Next**.
    2. For Field Label, enter Confirmation Code.
    3. For Length , enter 255.
    4. Use the default settings and click **Next** until you can save the field.
    5. Click **Save & New**.
        
        A new custom field window opens.
7. Add a picklist field to the Course Attendee object named Status.
    1. Select **Picklist** and then click **Next**.
    2. For Field Label, enter Status.
    3. For Values, select **Enter values, with each value separated by a new line**.
    4. In the text box, enter these values on separate lines: Waitlisted, Enrolled, and Canceled.
        
        If the attendee statuses are different for your company, change the names, and add or remove statuses in this step.
    5. Use the default settings and click **Next** until you can save the field.
    6. Click **Save & New**.
        
        A new custom field window opens.
8. Add a date field to the Course Attendee object named Waitlisted On.
    1. Select **Date**, and then click **Next**.
    2. For Field Label, enter Waitlisted On.
    3. Use the default settings and click **Next** until you can save the field.
    4. Click **Save**.
        
        ![Course Attendee object showing the list of fields created in this section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/proj_course_mgmt_course_attendee.png)

Previous Step: [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")

Next Step: [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")

#### See Also

- [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.")
- [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with.")
- [Create a Custom Object to Store Course Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_object.htm&release=264.0.0&type=5 "Create an object that stores information about a course like the description, start date, and whether it can be scheduled.")
- [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")
- [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")
- [Create After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5 "Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.")
- [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")
- [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")
- [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5 "Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.")
- [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")
- [Create a Button to Launch the Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_launch_button.htm&release=264.0.0&type=5 "Create an action button on the account object. Reps click the button on an account record page to start the screen flow and register an attendee from that account for a course.")