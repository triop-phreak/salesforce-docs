---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba4f6af29356789c4ac1b469ba1e7c15436295d728f0e0de92191b77b98a6116
title: Create After-Save Record-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4323fd57deee7d6a477f18e418d44fb95b648542c9b062791f4c03affab5d6e0
description: Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create After-Save Record-Triggered Flows

Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

These sample flows works in conjunction with the other sample flows in [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.").

After-save flows run after a record has been successfully saved to the database, which means they can safely perform actions that depend on the record already existing—such as sending emails, updating related records, or triggering external processes. Unlike before-save flows that focus on data validation, after-save flows handle the consequences of record creation or modification. In this course management system, you'll create two after-save flows: one that runs when a new course attendee is created to send confirmation emails and update course delivery status, and another that runs when a course attendee's status changes to Canceled to manage waitlists and notify affected parties. These flows are optimized for actions and related records, giving them the ability to perform DML operations on other objects, send emails, and make callouts—all while ensuring that the triggering record's data has already been validated and committed to the database.

Previous Step: [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")

Next Step: [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")

1. **[Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5)**  
    Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.
2. **[Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5)**  
    Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.

#### See Also

- [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.")
- [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with.")
- [Create a Custom Object to Store Course Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_object.htm&release=264.0.0&type=5 "Create an object that stores information about a course like the description, start date, and whether it can be scheduled.")
- [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")
- [Create a Custom Object to Store Course Attendee Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.htm&release=264.0.0&type=5 "Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.")
- [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")
- [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")
- [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")
- [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5 "Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.")
- [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")
- [Create a Button to Launch the Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_launch_button.htm&release=264.0.0&type=5 "Create an action button on the account object. Reps click the button on an account record page to start the screen flow and register an attendee from that account for a course.")