---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5b0982f4c4cee9f90f388dd8b1c1493436f587fe082a3e7a8960bdb15b83bc
title: Set Up Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cea60d6111d4e21676389319ccc00358e19db490e01939d39ee3d8a35051aa1a
description: Get Alerts up and running in your Student Success Hub org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Alerts

Get Alerts up and running in your Student Success Hub org.

- **[Learn About Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Alerts help support staff stay on top of concerns about grades, attendance, and other areas that impede student success. The Alert custom object is included with Student Success Hub. Every Alert is related to a Student Record Case and, of course, to the student Contact associated with that Case.
- **[Alerts Release Information](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    The Alert custom object was released with Student Success Hub 1.1, and Alerts have been enhanced in subsequent releases.
- **[Set or Verify Object and Field Permissions for Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Learn about the required permissions for the Alert object and fields.
- **[Configure Sharing Settings for Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Verify your default organization-wide sharing settings for the Alert object.
- **[Customize and Assign Alert Record Types](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Alert record types determine the types of Alerts that support staff can create.
- **[Assign the Compact Layout to the Alert Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Student Success Hub provides the Alerts Compact Layout. Make it the primary layout so that it appears on the Alert Lightning record page.
- **[Confirm or Customize the Alerts Related Lists on the Student Record Case Page](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    The Student Record Case Layout page layout included with Student Success Hub includes an Alerts tab with two Alerts related lists: one for Unresolved Alerts and one for Resolved Alerts. Review them now and customize them if desired.
- **[Confirm or Customize Alerts List Views](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    In K-12 orgs, Student Success Hub includes a My Open Alerts list view that allows support staff to quickly and easily view pending Alerts. The list view includes all Alerts that are owned by the support staff User and are unresolved—that is, whose Status is not a Closed value.
- **[Confirm or Customize the Lightning Record Page for Alert Records](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    To give support staff a detailed view of Alert records, Student Success Hub includes a Lightning record page layout called Support Alert.
- **[Create Additional Alert Relationships](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    The Alert object is related to Course Connection and Program Enrollment through preconfigured Alert relationships. Do your support staff members want to receive Alerts for other reasons, such as for attendance or behavior issues? If so, create Alert relationships for other Contact-related objects using the Alert Relationship custom metadata type. Just remember, the Alert object can have only one relationship at a time.
- **[Enable Status History Tracking](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Field history tracking is enabled by default on the Alert custom object. We recommend that you also enable tracking for the Alert Status field, for comprehensive tracking of an Alert's status history.
- **[Enable Mass Updating of Alert Statuses](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    Make it easy for support staff to update the statuses of multiple Alerts at once. For mass updating Alert statuses for multiple students, set up Alerts list views for that purpose. For mass updating Alert statuses for an individual student, you can enable an option in the Alert related lists on the Student Record Case. However, this option isn't recommended if you use different statuses for different Alert record types.
- **[Control Alert Assignment Feed Updates](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts.htm&release=264.0.0&type=5)**  
    When an Alert is assigned to someone other than the User who updated the Alert—that is, when the Alert record is edited and results in assignment to another User—Student Success Hub posts an update to the Alert's Chatter feed. The post @mentions the assigned User, notifying the assignee and followers of the Alert about the assignment. To turn off these automatic posts, disable the trigger handler that creates them.

## Learn About Alerts

Alerts help support staff stay on top of concerns about grades, attendance, and other areas that impede student success. The Alert custom object is included with Student Success Hub. Every Alert is related to a Student Record Case and, of course, to the student Contact associated with that Case.

Alerts can also be related to:

- a Program Enrollment record,
- a Course Connection record,
- a Case record other than the Student Record Case, or
- any other object that can be related to the Contact, such as a Term Grade record or even another Alert record.

However, the Alert object can only have one Alert Relationship at a time.

Student Success Hub provides triggers that enforce referential integrity when Alert records are created and updated, including automatically relating the Alert to the active Student Record Case for the specified student Contact, and the correct Program Enrollment, Course Connection, or another object, if one is specified. Student Success Hub also provides a preconfigured, customizable set of Alert record types that include the reasons for concern. For example, the Academic Alert record type offers reasons such as Grade Concern, Attendance Concern, and Academic Integrity (in higher ed orgs) or Grade Concern, Missing/Late Assignment, and Participation Concern (in K-12 orgs).

## Alerts Release Information

The Alert custom object was released with Student Success Hub 1.1, and Alerts have been enhanced in subsequent releases.

To get Alerts up and running in your org, complete the tasks in this article. Unless otherwise noted at the beginning of the task, all setup tasks are required regardless of the version of Student Success Hub that you originally installed. If you don’t know which version you started with, see [Keep Student Success Hub Up-to-Date](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5 "Stay informed about Salesforce.org product updates and release schedule.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note In higher ed orgs, Student Success Hub installs a Lightning record page for Alerts and a compact layout for the Alert page's highlights panel. It also adds the Alerts object to the app navigation menu and provides other configurations. If you didn't install the higher ed Alert configurations provided by Student Success Hub, or if you originally installed an earlier version of Student Success Hub that doesn't include them, complete [these additional Alert setup tasks](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_alerts_earlier.htm&release=264.0.0&type=5 "Complete these Alert setup tasks if you originally installed Student Success Hub 1.7 or earlier.") as needed for your org. Then return to this article and continue.

## Set or Verify Object and Field Permissions for Alerts

Learn about the required permissions for the Alert object and fields.

See [Configure K-12 Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_k12_configure.htm&release=264.0.0&type=5 "Give K-12 support staff the object and field permissions they need to work in Student Success Hub."), [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.") and [Configure Student Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_configure.htm&release=264.0.0&type=5 "Give students the object and field permissions they need to use Student Success Hub from the portal.").

## Configure Sharing Settings for Alerts

Verify your default organization-wide sharing settings for the Alert object.

See [Student Success Hub Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5 "Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.").

## Customize and Assign Alert Record Types

Alert record types determine the types of Alerts that support staff can create.

In higher ed orgs, Student Success Hub installs these Alert record types: Academic, Career, Financial Aid, Health, and Housing.

In K-12 orgs, Student Success Hub provides these default Alert record types: Academic, Attendance, Behavior, Career, Financial Aid, Health, and Housing.

Each record type has an associated set of default reasons for concern, defined in the Alert object's Reason picklist field. Some picklist values are shared across record types, while others are unique to one record type. For example, consider the default Reason value Missing/Late Application. It's shared by the Career, Financial Aid, and Housing record types. In contrast, Missing/Late Assignment is a Reason only for the Academic record type.

Customize the record types and their associated reasons as needed, and then assign the record types to the support staff profile. See [Assign Alert and Success Plan Record Types to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_assign_record_types.htm&release=264.0.0&type=5 "Give staff and admins access to record types needed to work with Alerts and Success Plans in Student Success Hub.").

## Assign the Compact Layout to the Alert Record Page

Student Success Hub provides the Alerts Compact Layout. Make it the primary layout so that it appears on the Alert Lightning record page.

1. From Setup, in Object Manager, click **Alert**.
2. On the Compact Layouts page, click **Compact Layout Assignment** and then click **Edit Assignment**.
3. Set Primary Contact Layout to **Alerts Compact Layout**.
4. Save your changes.

## Confirm or Customize the Alerts Related Lists on the Student Record Case Page

The Student Record Case Layout page layout included with Student Success Hub includes an Alerts tab with two Alerts related lists: one for Unresolved Alerts and one for Resolved Alerts. Review them now and customize them if desired.

1. In Student Success Hub, go to a Student Record Case page.
2. Click the **Alerts** tab.
    
    If desired, edit the component—for example, remove the Resolved Alerts related list or remove the Change Status button from the Resolved Alerts related list.
3. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/resources-product/images/setup.png) and choose **Edit Page**.
4. Make your edits and save your changes.

If you're using a different Student Record Case layout, here's how to manually add the Alerts related lists to the page.

1. On any Student Record Case record, click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/resources-product/images/setup.png) in the page header and select **Edit Page**.
2. In the Lightning App Builder, click the Tabs component and in the Properties pane, click **Add Tab**.
3. Click the newly added tab in the Tabs list, change the Tab Label to **Custom**, and for the Custom Tab Label, enter Alerts.
4. Click **Done**.
5. If desired, drag the Alerts tab to a different position in the Tabs list. For example, make it appear first and make it the Default Tab for the page.
    
    Now, add two instances of the Alerts Related List component to the page: one for unresolved Alerts and one for resolved Alerts.
6. With the Alerts tab selected in the Tabs component on the page, drag the Alerts Related List component from the menu of components to the Alerts tab. Then drag another one below the first.
    
    By default, the two related lists show Unresolved Alerts, so change one to show resolved Alerts.
7. Select the second Unresolved Alerts component and, in the Properties pane, set the Status field to Resolved. Also, verify whether to Hide or Show New Button on this component.
8. Save your changes.

Now you have two Alerts related lists on the Student Record Case: one for Unresolved Alerts and one for Resolved Alerts.

## Confirm or Customize Alerts List Views

In K-12 orgs, Student Success Hub includes a My Open Alerts list view that allows support staff to quickly and easily view pending Alerts. The list view includes all Alerts that are owned by the support staff User and are unresolved—that is, whose Status is not a Closed value.

1. In the Student Success Hub app, choose **Alerts** from the app navigation menu and select the My Open Alerts list view. It includes these fields:
    
    - Student Contact
    - Alert #
    - Record Type
    - Priority
    - Reason
    - Status
    - Created Date
2. Customize the Visible Fields and create other list views as desired. Be sure to keep Record Type, because record types determine the reason for the Alert.
3. Save your changes.

If you need to, here's how create a similar Alerts list view to give support staff the information they need to process Alerts in their caseloads.

1. In the Student Success Hub app, choose **Alerts** from the app navigation menu and select the All list view.
2. Click ![List View Controls icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_list_view_controls_icon.png) and select **Select Fields to Display**.
3. Make sure these fields are in the Visible Fields list: Student Contact, Alert #, Record Type, Student Record, Reason, Status, Created By, and Created Date.
4. Save your changes.

## Confirm or Customize the Lightning Record Page for Alert Records

To give support staff a detailed view of Alert records, Student Success Hub includes a Lightning record page layout called Support Alert.

In K-12 orgs, the layout features a path to guide support staff through the Alert process. A sample Attendance Alert path is included. If your org doesn't include the path, you can add it, and you can customize the path to work with other Alert record types. You can customize the page layout in other ways, too. For example, add the Case field to the layout to give your support staff a way to quickly create a Case escalation from an Alert record. From Setup, search for and then select **Lightning App Builder**, then click **Edit** for the Support Alert page.

![The K-12 Support Alert Lightning record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_alert_path.png)

## Create Additional Alert Relationships

The Alert object is related to Course Connection and Program Enrollment through preconfigured Alert relationships. Do your support staff members want to receive Alerts for other reasons, such as for attendance or behavior issues? If so, create Alert relationships for other Contact-related objects using the Alert Relationship custom metadata type. Just remember, the Alert object can have only one relationship at a time.

### Create a Lookup Field for the Related Object

1. From Setup, in Object Manager, click **Alert**.
2. Click **Fields & Relationships**, then click **New**.
3. Select **Lookup Relationship** as the data type and click **Next**.
4. Choose an object to relate to the Alert. For example, choose **Attendance Event**. Click **Next**.
5. Enter a Field Label and Field Name. For example, enter Attendance Event Lookup for the Field Label, and then press Tab to populate Attendance\_Event\_Lookup for the Field Name. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note Lookup filters make sure support staff get only the Alerts related to a specific student. For example, the filter criteria Alert: Student Contact ID EQUALS Program Enrollment: Contact ID filters out enrollments that aren't related to a student.
6. Set the appropriate field-level security. Click **Next**.
7. Select the page layouts that should include the new field. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note Don't add the Related Record Name and Related Record ID fields to any page layouts. Otherwise, someone might update them manually.
8. Name the related lists.
9. Save your changes.

### Create an Alert Relationship Custom Metadata Type

1. From Setup, search for then select **Custom Metadata Types**.
2. Click **Manage Records** next to Alert Relationship.
3. Click **New**.
4. Enter a value for Label and Alert Relationship Name.
5. Enter a value for Relationship Field on Alert Object.
    
    Make sure this value is the API name of the field, otherwise the configuration won't work. For example, if you created a field named Attendance\_Event\_Lookup when you created the lookup field earlier, enter Attendance\_Event\_Lookup\_\_c here.
6. Save your changes.
    
    On the Alert record, the Related To field might take a couple of minutes to populate. If you don't see it after a few minutes, check the permissions and field-level security on the object you're trying to relate.

## Enable Status History Tracking

Field history tracking is enabled by default on the Alert custom object. We recommend that you also enable tracking for the Alert Status field, for comprehensive tracking of an Alert's status history.

1. From Setup, in Object Manager, click **Alert**.
2. On the Fields & Relationships page, click **Set History Tracking**.
3. Select the **Status** field.
4. Save your changes.

## Enable Mass Updating of Alert Statuses

Make it easy for support staff to update the statuses of multiple Alerts at once. For mass updating Alert statuses for multiple students, set up Alerts list views for that purpose. For mass updating Alert statuses for an individual student, you can enable an option in the Alert related lists on the Student Record Case. However, this option isn't recommended if you use different statuses for different Alert record types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note You can also configure Alerts list views and related lists with buttons that allow support staff to create Cases and apply Success Plans to multiple Alerts at once. These mass actions can be applied even when Alerts are of different record types. See [Set Up Mass Actions for Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts_mass_actions.htm&release=264.0.0&type=5 "Set up your support staff to use mass action buttons to create Cases and apply Success Plans for multiple Alerts.").

### Enable Mass Updates from Alerts List Views

1. Go to a custom Alerts list view or create a new one.
2. Filter the list view to show a single record type only. List views showing multiple record types can't be configured to allow mass editing.
    
    1. From the list view controls menu, select **Edit List Filters**.
    2. Click **Add Filter**.
    3. Specify the Record Type field, the equals operator, and the record type value that you're filtering for, and then click **Done**.
    4. Save your changes.
3. Repeat the steps to create filtered list views for other Alert record types as needed.
    
    Your filtered Alerts list views now show checkboxes that support staff can use to select multiple Alerts (of the specified record type) and mass update those Alert statuses.

### Enable Mass Updates from the Alerts Related Lists on Student Record Cases

Student Success Hub enables mass updates on the Alerts related lists on the included Student Record Case Lightning page layout. If you're using a different Student Record Case layout or need to enable mass updates manually, here's how.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important If you use different statuses for different Alert record types, don't enable mass updates from the Alerts related list on Student Record Cases. Instead, allow mass status updates only from the Alert object list view.

1. From Setup, search for and then select **Custom Settings**.
2. Next to SSH Hierarchy Settings, click **Manage**.
3. Click **Edit** and then select **Allow Mass Status Update in Alert Related List**.
4. Save your changes.
    
    This change makes two items visible in the Alerts related lists on Student Record Cases: checkboxes for selecting multiple Alerts, and a Change Status button for applying a mass status update.
    
    ![The Unresolved Alerts related list with call-outs on the disabled Change Status button and the row selectors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_alert_mass_action.png)

## Control Alert Assignment Feed Updates

When an Alert is assigned to someone other than the User who updated the Alert—that is, when the Alert record is edited and results in assignment to another User—Student Success Hub posts an update to the Alert's Chatter feed. The post @mentions the assigned User, notifying the assignee and followers of the Alert about the assignment. To turn off these automatic posts, disable the trigger handler that creates them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Other options for disabling feed updates include disabling feed tracking on the Alert object or disabling Chatter for your org. Disabling by using these options prevents the trigger handler from running.

1. Click ![The App Launcher icon, which is a grid of dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_app_launcher_icon.png) and search for and then select **Trigger Handlers**.
2. Select a list view, such as All - Main Fields, that shows trigger handlers with their TDTM class names.
3. Click the action menu for the sfal.AlertNotification\_TDTM class and select **Edit**.
4. Deselect the Active field.
5. If you're permanently disabling Alert assignment feed updates, also select the User Managed field to prevent the trigger handler from reactivating after future updates to the Student Success Hub.
6. Save your changes.