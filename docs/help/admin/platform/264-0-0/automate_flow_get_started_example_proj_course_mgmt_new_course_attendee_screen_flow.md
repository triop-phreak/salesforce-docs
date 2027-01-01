---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1436ffe2e61b3416a0b222c27e11826de02b30f9fda19d71bed3523bb600b3d
title: Create a Screen Flow to Register Course Attendees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c76e1435638217b9a670eec4c08b7132a9b79ead6e4fd4724cd33db957ece6
description: Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Screen Flow to Register Course Attendees

Streamline a registration process with a screen flow. Reps can use the screen flow to make sure they get all relevant information about a course attendee and the course delivery to sign the attendee up for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d80754e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow__d3048e746">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80754e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80754e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

This sample flow works in conjunction with the other sample flows in [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.").

This screen flow provides a guided user interface for reps to register course attendees, collecting necessary information step by step and handling errors gracefully. The flow first gathers attendee details through input components, then checks for duplicate contacts to avoid creating redundant records. Next, it displays available course deliveries filtered by the attendee's region and scheduled in the future, allowing the rep to select the appropriate course. When the rep submits the registration, the flow creates a course attendee record, which triggers the before-save flow to validate the data and set the enrollment status. The screen flow includes fault path handling to catch and display user-friendly error messages if issues occur—such as when someone tries to register the same person for the same course twice. Finally, the flow shows a confirmation screen indicating whether the attendee was enrolled or waitlisted. This approach ensures that reps always collect complete, valid information while the automated flows handle the business logic behind the scenes.

## Create a Course Registration Screen Flow

Create a screen flow and flow resources for reps to register a course attendee for a course delivery.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation app, click **New**. Select **Screen Automations**, and then select **Screen Flow**.
    - From Setup, click **New Flow**. Select **Screen Automations**, and then select **Screen Flow**.
3. Create a picklist choice set to hold the attendee’s region to use on the screen.
    
    The attendee’s region is used to find course deliveries that are near an attendee's location.
    
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Picklist Choice Set**.
    3. For API Name, enter RegionPicklistChoiceSet.
    4. For Description, enter Stores the region of the attendee so we can show only courses that are available in the attendee’s region..
    5. For Object, select **Course Delivery**.
    6. For Data Type, select **Picklist**.
    7. For Field, select **Region\_\_c**
    8. Click **Done**.
4. Create a variable to store the ID of the account record where the rep clicks the button to start the flow.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Variable**.
    3. For API Name, enter recordId.
    4. For Description, enter Stores the ID of the account record where the rep starts the flow. This ID is used to create records that are related to the account and is passed into the flow.
    5. For Data Type, select **Text**.
    6. For Availability Outside the Flow, select **Available for input**.
    7. Click **Done**.

## Configure the Flow to Create a Contact for a Course Attendee

Add elements to the screen flow to collect attendee information, check that a new contact isn’t a duplicate, and if the contact is unique, create a contact record.

1. Collect attendee information with a Screen element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Collect Attendee Details.
    3. For API Name, enter CollectAttendeeDetailsScreen.
    4. For Description, enter Collects details from the flow user about the attendee to create.
2. Capture the name of the attendee on the screen with a Name component.
    1. In the Components menu, click the **Name** component.
        
        A name component is added to the Collect Attendee Details screen.
    2. In the Name properties panel, for API Name, enter AttendeeNameComponent.
3. Capture the email of the attendee on the screen with an Email component.
    1. In the Components menu, click the **Email** component.
        
        An email component is added to the Collect Attendee Details screen.
    2. In the Email properties panel, for API Name, enter AttendeeEmailComponent.
4. Get the attendee’s region from the screen with a Picklist component.
    1. In the Components menu, click the **Picklist** component.
        
        A picklist component is added to the Collect Attendee Details screen.
    2. In the Picklist properties panel, for Label, enter Attendee Region.
    3. For API Name, enter AttendeeRegionPicklistComponent
    4. Select **Require**.
    5. For Data Type, select **Text** and then for Component Type, select **Picklist**.
    6. For Choice, select **RegionPicklistChoiceSet**.
        
        The values for the picklist component are provided by RegionPicklistChoiceSet.
    7. Click **Done**.
5. Get a contact with the same last name and email with a Get Records element.
    1. After the screen element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Get Records**.
    2. For Label, enter Get Duplicate Contact.
        
        The API name auto-fills.
    3. For Description, enter Gets a contact record that has the same last name and email as AttendeeNameComponent and AttendeeEmailComponent on CollectAttendeeDetailsScreen. Stores the result in the Contact from Get Duplicate Contact record variable.
    4. For Object, select **Contact**.
    5. In the Filter Contact Records section, For Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **Last Name**.
    7. For Operator, select **Equals**.
    8. For Value, select **Collect Attendee Details > AttendeeNameComponent > Last Name**.
    9. Click **\+ Add Condition**.
        
        A second condition is added under Filter Contact Records.
    10. For Field, select **Email**.
    11. For Operator, select **Equals**.
    12. For Value, select **Collect Attendee Details > AttendeeEmailComponent > Value**.
6. Add a variable to store the contact ID for a new course attendee record.
    1. To open the Toolbox, click ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png).
    2. Click **New Resource**, and then select **Variable**.
    3. For API Name, enter AttendeeContactId.
    4. For Description, enter Stores the contact ID of the contact for the course attendee.
    5. For Data Type, select **Text**.
    6. Click **Done**.
7. Determine whether the get records element found a duplicate contact with a Decision element.
    1. After the get records element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Duplicate Found?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether a contact was found in Get Duplicate Contact.
    4. For Select Decision Logic, select **Define Manually (Default)**.
    5. For Outcome Label, enter Yes.
    6. For Outcome API Name, enter IsDuplicate.
    7. For Resource, select **Contact from Get Duplicate Contact**.
    8. For Operator, select **IsNull**.
    9. For Value, select **False**.
    10. Under Outcome Order, select **Default Outcome**.
    11. For Label enter No.
8. If a duplicate is found, store contact ID of the contact from the Get Duplicate Contact element in the AttendeeContactId variable with an Assignment element.
    1. On the Yes path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Assignment**.
        
        The Assignment panel opens.
    2. For Label, enter Set AttendeeContactId Variable to Existing ID.
        
        The API name auto-fills.
    3. For Description, enter Sets the value of the AttendeeContactId variable to the contact ID of the record returned by Get Duplicate Contact.
    4. For Variable, select **AttendeeContactId**.
    5. For Operator, select **Equals**.
    6. For Value, select **Get Duplicate Contact > Contact ID**.
9. Create a contact record if no duplicate contact is found with a Create Records element. The contact’s account is the ID of the record where the rep started the screen flow.
    1. On the No path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Create Records**.
    2. For Label, enter Create Contact Record for Attendee.
        
        The API name auto-fills.
    3. For Description, enter Using the information from CollectAttendeeDetailsScreen, creates a contact record to store an attendee's information. Store the new record in the Contact from Create Contact Record for Attendee record variable.
    4. For How to set record field values, select **Manually**.
    5. For Object, select **Contact**.
        
        The Last Name field is automatically selected as the first field.
    6. For Value, select **Collect Attendee Details > AttendeeNameComponent > Last Name**.
    7. Click **\+ Add Field**.
        
        A second field is added under Set Field Values for the Contact.
    8. For Field, select **First Name**.
    9. For Value, select **Collect Attendee Details > AttendeeNameComponent > First Name**.
    10. Click **\+ Add Field**.
        
        A third field is added under Set Field Values for the Contact.
    11. For Field, select **Email**.
    12. For Value, select **Collect Attendee Details > AttendeeEmailComponent > Value** | **.**.
    13. Click **\+ Add Field**.
        
        A fourth field is added under Set Field Values for the Contact.
    14. For Field, select **Account ID**.
    15. For Value, select **recordId**.
    16. Select **Manually assign variables (advanced)**.
        
        The Store Contact ID in Variable section expands.
    17. For Variable, select **AttendeeContactId**.

## Configure the Flow to Register a Course Attendee for a Course Delivery

Add a screen element to select a course delivery and then add a create records element to create the course attendee record. If there's an issue with the attendee record creation, this flow handles the error and sets the flow on the right path.

1. Get future course deliveries in the course attendee’s region with a Get Records element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png)before the End element, and select **Get Records**.
    2. For Label, enter Get Course Deliveries.
        
        The API name auto-fills.
    3. For Description, enter Gets future scheduled and full course deliveries that are located in the attendee's region and sorts them in ascending order by the start date of the course.
    4. For Object, select **Course Delivery**.
    5. For Condition Requirements, select **Custom Condition Logic Is Met**.
    6. For Condition Logic, enter 1 AND 2 AND (3 OR 4).
    7. In the Filter Course Records section, For Field, select **Region**.
    8. For Operator, select **Equals**.
    9. For Value, select **Collect Attendee Details > Attendee Region**.
    10. Click **\+ Add Condition**.
        
        A second condition is added to the Filter Course Records section.
    11. For Field, select **Start Date**.
    12. For Operator, select **Greater Than**.
    13. For Value, select **Running Flow Interview > Current Date**.
    14. Click **\+ Add Condition**.
        
        A third condition is added to the Filter Course Records section.
    15. For Field, select **Status**.
    16. For Operator, select **Equals**.
    17. For Value, select **Scheduled**.
    18. Click **\+ Add Condition**.
        
        A fourth condition is added to the Filter Course Records section.
    19. For Field, select **Status**.
    20. For Operator, select **Equals**.
    21. For Value, select **Full**.
    22. In the Sort Course Records section, for Sort Order, select **Ascending**.
    23. For Sort By, select **Start\_Date\_\_c**.
    24. For How Many Records to Store, select **All Records**.
    25. For How to Store Record Data, select **Automatically store all fields**.
2. Collect course delivery information for a course attendee with a Screen element.
    1. After the Get Course Deliveries element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
    2. For Label, enter Select Course Delivery.
    3. For API Name, enter SelectCourseDeliveryScreen
    4. For Description, enter Displays future scheduled and full course deliveries available in the course attendee’s region in date order in a data table, and allows the flow user to select the course that the attendee wants to sign up for.
3. Show directions for the rep in a Display Text component.
    1. In the Components menu, click the **Display Text** component.
        
        The Display Text properties panel opens.
    2. For API Name, enter DirectionsDisplayTextComponent.
    3. In the text box, enter Select a course delivery that the attendee wants to attend. If you select a course delivery that’s full, the attendee is added to the waitlist.
4. List the scheduled course deliveries and allow the rep to select one with a Data Table component.
    
    1. In the Components menu, click the **Data Table** component.
    2. In the Data Table properties panel, for API Name, enter CourseDeliveriesDataTable.
    3. For Label, enter Course Deliveries.
    4. Select **Use Label as the table title**.
    5. For Source Collection, select **Courses Deliveries from Get \_Course\_Deliveries**.
    6. Next to Configure Rows, click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png).
        
        The Configure Rows section expands.
    7. For Row Selection Mode, select **Single**.
    8. Select **Require user to make a selection**.
    9. Next to Configure Rows, click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png).
        
        The Configure Rows section collapses.
    10. Next to Configure Columns, click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png).
        
        The Configure Columns section expands.
    11. For Source Field, select **Start\_Date\_\_c**.
    12. For the column with a source field of Start\_Date\_\_c, click **Done**.
        
        The Start Date source field is added to the Configure Columns section.
    13. Click **\+ Add Column**.
        
        A new Column Options section is added to the Configure Columns section under the Start Date source field.
    14. For Source Field, select **Region\_\_c**.
    15. For the column with a source field of Region\_\_c, click **Done**.
        
        The Region source field is added to the Configure Columns section.
    16. Click **\+ Add Column**.
        
        A new Column Options section is added to the Configure Columns section under the Region source field.
    17. For Source Field, select **Name**.
    18. For the column with a source field of Name, click **Done**.
        
        The Course Delivery Name source field is added to the Configure Columns section.
    19. Click **\+ Add Column**.
        
        A new Column Options section is added to the Configure Columns section under the Course Delivery Name source field.
    20. For Source Field, select **Status\_\_c**.
    21. For the column with a source field of Status\_\_c, click **Done**.
        
        The Status source field is added to the Configure Columns section.
    22. Click **Done** for the screen.
    
    The Select Course Delivery screen element is added to the flow.
5. Create a course attendee record that connects a contact and a course delivery with a Create Records element.
    
    1. After the Select Course Delivery element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Create Records**.
    2. For Label, enter Create Course Attendee Record.
        
        The API name auto-fills.
    3. For Description, enter Creates a course attendee record to store information about the course delivery the attendee selects, using the information collected in the Select Course Delivery screen element.
    4. For How to set record field values, select **Manually**.
    5. For Object, select **Course Attendee**.
    6. For Field, select **Course Delivery**.
    7. For Value, select **Select Course Delivery > CourseDeliveriesDataTable > First Selected Row > Record ID**.
    8. Click **\+ Add Field**.
        
        A second field is added under Set Field Values for the Course Attendee.
    9. For Field, select **Attendee**.
    10. For Value, select **AttendeeContactId**.
    
    Before the new record is created, the [Manage New Course Attendee Records](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.") record-triggered flow runs. The before-save record triggered flow can set field values for a new course attendee record before the record is saved or prevent a duplicate course attendee record’s creation by returning a custom error.
6. Handle any errors that the Create Course Attendee Record element encounters by configuring a Fault path.
    1. On the Create Course Attendee Record element, click on the three dots.
        
        The quick action menu is displayed.
    2. Select **Add Fault Path**.
7. Determine what went wrong with creating a record with a Decision element in the fault path.
    
    This step determines whether the flow error is due to a duplicate course attendee record, or if there is another error.
    
    1. On the Fault path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Duplicate Course Attendee?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether the error that occurred while creating a course attendee record was a duplicate record error or something else.
    4. For Select Decision Logic, select **Define Manually (Default)**.
    5. For Outcome Label, enter **Yes**.
    6. For Outcome API Name, enter **IsDuplicateRecord**.
        
        For this outcome’s condition, we’re checking whether the create records element encountered a duplicate record error. This error message can be a result of the custom error message in the Create a Duplicate Record Error Message element of the [Manage New Course Attendee Records](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.") record-triggered flow. It can also result from the standard error message that Salesforce returns when you have created a custom validation rule or duplicate rule that blocks creation of duplicate records.
    7. For Resource, select **Running Flow Interview> FaultMessage**.
    8. For Operator, select **Contains**.
    9. For Value, enter because it already exists.
        
        This is the custom message from the Create a Duplicate Record Error Message element. If you used a different error message in your version of that flow, enter your error message for Value.
    10. Under Outcome Order, select **Default Outcome**.
    11. For Label enter No.
8. Tell the rep that you couldn’t create the course attendee because it’s a duplicate record with a Screen element.
    1. On the Fault path's Yes path , click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
        
        The Screen panel opens.
    2. For the Label, enter Show Duplicate Error Message.
        
        The API Name auto-fills.
    3. For Description, enter Displays a message to the flow user that the course attendee is already registered for the course delivery.
    4. In the Components menu, click the **Display Text**component.
        
        A display text component is added to the screen and the Display Text properties panel opens.
    5. For API Name, enter DuplicateRecordErrorDisplayTextComponent.
    6. In the text box, enter The attendee is already signed up for this course delivery.
    7. Click **Done**.
9. Make the Show Duplicate Error Message element the last element in the Yes path.
    1. After the Show Duplicate Error Message element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **End**.
        
        The last element in the Fault path’s Yes path is an End element.
10. Tell the rep that you couldn’t create the course assignee because something went wrong with the record creation with a Screen element.
    
    1. Click the three dots to open the element options on the Show Duplicate Error Message screen element.
        
        The quick action menu is displayed.
    2. Select **Copy Element**.
    3. On the Fault path's No path , click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Paste 1 Element**.
    4. Select the pasted element.
        
        The Edit Screen window opens.
    5. For the Label, enter Show General Error Message.
        
        The API Name auto-fills.
    6. For Description, enter Displays a general error message to the flow user that the course attendee record couldn’t be created because something went wrong.
    7. Select the Display Text component on the screen.
        
        The Display Text properties panel opens.
    8. For API Name, enter GeneralErrorDisplayTextComponent.
    9. In the text box, enter Something went wrong, and we couldn't register the attendee for the course delivery. Try again later.
    10. Click **Done**.
    
    The fault path for the Create Course Attendee Record element is complete.
11. Determine whether the new course attendee is enrolled or waitlisted with a Decision element.
    1. After the Create Course Attendee Record element, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Enrolled or Waitlisted?.
        
        The API name auto-fills.
    3. For Description, enter Determines whether the course attendee is enrolled in the course delivery or waitlisted because the course delivery was full.
    4. For Select Decision Logic, select **Define Manually (Default)**.
    5. For Outcome Label, enter **Enrolled**.
    6. For Outcome API Name, enter **IsEnrolled**.
    7. For Resource, select **Course Attendee from Create Course Attendee > Status**.
    8. For Operator, select **Equals**.
    9. For Value, select **Enrolled**.
    10. In Outcome Order, click ![Add outcome button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/decision_element_add_outcome_button.png).
        
        A new outcome is added after the Enrolled outcome.
    11. For Outcome Label, enter **Waitlisted**.
    12. For Outcome API Name, enter **IsWaitlisted**.
    13. For Resource, select **Course Attendee from Create Course Attendee Record > Status**.
    14. For Operator, select **Equals**.
    15. For Value, select**Waitlisted**.
    16. Under Outcome Order, select **Default Outcome**.
    17. For Label enter Other.
12. Tell the rep that the new course attendee is enrolled.
    1. On the Enrolled path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Screen**.
        
        The New Screen window opens.
    2. For Label, enter Show Enrolled Message.
    3. For API Name, enter ShowEnrolledMessageScreen
    4. For Description, enter Displays a message to the flow user that the course attendee was enrolled in the course delivery.
    5. In the Components menu, click the **Display Text**component.
        
        A display text component is added to the screen and the Display Text properties panel opens.
    6. For API Name, enter EnrolledMessageDisplayTextComponent.
    7. In the text box, enter The attendee is now registered for the course delivery.
    8. Click **Done**.
13. Tell the rep that the new course attendee is waitlisted.
    1. Click the three dots to open the element options on the Show Enrolled Message element.
        
        The quick action menu is displayed.
    2. Select **Copy Element**.
    3. On the Waitlisted path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then click **Paste 1 Element**.
    4. Select the pasted element.
        
        The Edit Screen window opens.
    5. For the Label, enter Show Waitlisted Message.
    6. For API Name, enter ShowWaitlistedMessageScreen
    7. For Description, enter Displays a message to the flow user that the course is full and the attendee has been added to the waitlist.
    8. Select the display text component.
        
        The Display Text properties panel opens.
    9. For API Name, enter WaitlistedMessageDisplayTextComponent.
    10. In the text box, enter This course delivery is full. The attendee has been added to the waitlist.
    11. Click **Done**.
14. Tell the rep that the new course attendee has an invalid status.
    1. Click the three dots to open the element options on the Show Enrolled Message element.
        
        The quick action menu is displayed.
    2. Select **Copy Element**.
    3. On the Other path, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then click **Paste 1 Element**.
    4. Select the pasted element.
        
        The Edit Screen window opens.
    5. For the Label, enter Show Invalid Status Message.
    6. For API Name, enter ShowInvalidStatusMessageScreen
    7. For Description, enter Displays a message to the flow user that the course attendee record has been created, but it doesn’t have a valid status.
    8. Select the display text component.
        
        The Display Text properties panel opens.
    9. For API Name, enter InvalidStatusMessageDisplayTextComponent.
    10. In the text box, enter The course attendee has been added, but the record status is neither enrolled or waitlisted. Check the record. If the Confirmation Code field contains a value, set the Status field to Enrolled. If the Confirmation Code field is empty, set the Status field to Waitlisted.
    11. Click **Done**.
15. Save the flow.
    
    1. Click **Save**.
    2. For Label, enter Register New Attendee for a Course.
        
        The API name auto-fills.
    3. For Description, enter Collects contact, course attendee, and course delivery information. Creates a course attendee record using a new or existing contact record and the selected course delivery.
    
    ![Screen flow on the canvas with the Create Course Attendee Record for Student create records element configuration panel open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/proj_course_mgmt_screen_flow.png)
    
    Previous Step: [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")
    
    Next Step: [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")

#### See Also

- [Automate a Course Management Process Project](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt.htm&release=264.0.0&type=5 "Use this project if your business delivers something that requires people to sign up for it, like courses, programs, seminars, trainings, or services. This flow project walks you through automating a course management system. It demonstrates how to create objects to hold custom data and build record-triggered and screen flows.")
- [Create Your Data Model](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_data_model.htm&release=264.0.0&type=5 "Build the foundation of your course management system by creating custom objects to store course information, course deliveries, and course attendees. A well-designed data model ensures your automations have the right data structure to work with.")
- [Create a Custom Object to Store Course Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_object.htm&release=264.0.0&type=5 "Create an object that stores information about a course like the description, start date, and whether it can be scheduled.")
- [Create a Custom Object to Store Course Delivery Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_delivery_object.htm&release=264.0.0&type=5 "Create an object to hold information about a delivery of a course like the instructor, region, and start date.")
- [Create a Custom Object to Store Course Attendee Information](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_course_attendee_object.htm&release=264.0.0&type=5 "Create an object to hold information about a course attendee delivery like the attendee's name, selected course, and attendee status.")
- [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.")
- [Create After-Save Record-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_after_save_flows.htm&release=264.0.0&type=5 "Build flows that run after course attendee records are saved. These flows handle notifications, update related records, and manage business processes that depend on successful record creation or updates.")
- [Create an After-Save Record-Triggered Flow for Course Attendee](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs after a new course attendee record is saved. If the course delivery is now full, set the course delivery status to full and email the instructor. Send an email notification to the new course attendee.")
- [Create an After-Save Record-Triggered Flow for Changed Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_after_save_course_attendee_changed_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow that runs if the Attendee Status field of a course attendee record is updated to Canceled. If the class has a waitlist, change the status of the first course attendee on the waitlist to be enrolled. Send notifications to the canceled and enrolled course attendees.")
- [Test and Activate All Course Management Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_test_and_activate.htm&release=264.0.0&type=5 "Test each flow in your course management system to ensure that it work correctly. Then activate it.")
- [Create a Button to Launch the Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_create_launch_button.htm&release=264.0.0&type=5 "Create an action button on the account object. Reps click the button on an account record page to start the screen flow and register an attendee from that account for a course.")