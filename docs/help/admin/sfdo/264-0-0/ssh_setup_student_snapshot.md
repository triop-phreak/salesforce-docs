---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab05435c2f4f47080e08ca964aae5e473301a460b36b0af666a93547f366e7fb
title: Set Up the Student Snapshot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_student_snapshot.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0138eda796a1bff654b63cc29b51fea6ddd261d1c7d24db37f189ec861bcb6d6
description: Let support staff quickly see key details by configuring the Student Snapshot component on the Student Record Case page.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up the Student Snapshot

Let support staff quickly see key details by configuring the Student Snapshot component on the Student Record Case page.

- **[Learn About the Student Snapshot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    The Student Snapshot, a Lightning web component that appears on the Student Record Case page, highlights essential details about a student. The default configuration depends on the Student Success Hub version you install.
- **[Allow Student Snapshot Field Customization](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    Allow customization of the fields that appear in the Student Snapshot on the Student Record Case page.
- **[Customize the Student Snapshot Field Set](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    To highlight the data that's most important to see at a glance, you can customize the fields that appear in the Student Snapshot on the Student Record Case page. Use the Student Snapshot Details field set that comes with Student Success Hub.
- **[Use a Student's Chosen Full Name in the Snapshot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    By default, the Student Snapshot shows the first and last name from the student's Contact record, which tends to be the student's legal name. However, you can show a student's chosen full name instead. The chosen full name is the name the student prefers, which could differ from their legal name.
- **[Add Student Photos to the Snapshot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    Student Success Hub allows you to add photos to the Snapshot so that support staff have a picture of the student to go with the name.
- **[Customize the Item Counters in the Snapshot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    The counters that appear by default in the Student Snapshot on the Student Record Case page depend on the Student Success Hub version that you install.
- **[Show the Snapshot on Lightning Record Pages for Other Case Types](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5)**  
    The Student Snapshot shows data related to the student's open Case record, but the data—and the component—can be shown on page layouts for other Case record types.

## Learn About the Student Snapshot

The Student Snapshot, a Lightning web component that appears on the Student Record Case page, highlights essential details about a student. The default configuration depends on the Student Success Hub version you install.

By default, the K-12 Student Snapshot shows:

- The student Contact's name.
- A photo of the student, if one is provided.
- A headline field that shows the student Contact's related Account.
- Item counters, including the number of unresolved Alerts and the number of open Success Plans associated with the student's Case.
- Detail fields that include the student's Case Status and their email address.

![The K-12 Student Snapshot component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_student_snapshot_k12.png)

By default, the higher ed Student Snapshot shows:

- The student Contact's name.
- A photo of the student, if one is specified. The photo is either the student's User photo, which the student uploads to the portal, or one that you [upload and define using a custom setting](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5 "Let support staff quickly see key details by configuring the Student Snapshot component on the Student Record Case page.").
- Headline fields that show the student Contact's primary academic program and the student Contact's primary department affiliation, if specified.
- Item counters that include the number of incomplete Tasks, the number of unresolved Alerts, and the number of upcoming scheduled appointments.
- Detail fields that show the date of the student's last appointment with a support staff member, the Status of the Student Record Case, and the student's FERPA status (an EDA Contact field).

![The higher ed Student Snapshot component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_student_snapshot_hed.png)

The Student Snapshot is highly customizable. You can change the content of the headline, detail fields, and item counters. You can also show a student's chosen full name instead of their legal name. And you can [upload photos](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&release=264.0.0&type=5 "Let support staff quickly see key details by configuring the Student Snapshot component on the Student Record Case page.") to give support staff a picture to go with the student's name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note When Salesforce is licensed and configured for student users and Experience Cloud sites, an abridged version of the Student Snapshot appears in the Appointment Manager, where it's called the Attendee Snapshot. You can't customize the fields and counters in the Attendee Snapshot. The Attendee Snapshot always shows the date of the student's last appointment, if any, and the Tasks and Alerts counters.

## Allow Student Snapshot Field Customization

Allow customization of the fields that appear in the Student Snapshot on the Student Record Case page.

1. From Setup, search for and then select **Custom Settings**.
2. Next to SSH Hierarchy Settings, click **Manage**.
3. Click **Edit**.
4. Configure the Student Snapshot settings.
    
    1. Select **Customize Student Snapshot Fields**. You can restore the default configuration at any time. In new Student Success Hub installations, Customize Student Snapshot Fields is selected by default.
    2. For Student Snapshot Headline Fields, specify how many headline fields to show. You can show up to 4. If you don't want any headline fields, enter 0.
5. Save your changes.

After you allow Snapshot field customization, edit the field set to show the data you want support staff to see.

## Customize the Student Snapshot Field Set

To highlight the data that's most important to see at a glance, you can customize the fields that appear in the Student Snapshot on the Student Record Case page. Use the Student Snapshot Details field set that comes with Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Editing the Student Snapshot Details field set is the only way to customize Student Snapshot fields. Other field sets are not supported.

1. From Setup, in Object Manager, select **Case**, then select **Field Sets**.
2. Next to Student Snapshot Details, select **Edit** from the dropdown menu.
3. Drag fields you want in the field set.
4. Save your changes.
5. Go to any Student Record Case, refresh the page, and confirm your changes.

Keep in mind these guidelines when selecting fields.

- You can use standard, custom, or EDA fields from the Student Record Case, related Contact, or related Account. If you created a K-12 Student Success Hub org, you can also use K-12 Architecture Kit fields from the Student Record Case, related Contact, or related Account.
- Headline fields appear prominently under the student's name. For example, if you specify a value of 2 in the Student Snapshot Headline Fields custom setting, the Snapshot displays the first two fields in the list as headlines—without field labels and with hyperlinks if they're lookup fields. This means that only fields showing self-explanatory values are well-suited to serve as headlines. Checkbox fields and variants of date/time fields are _not_ good headline candidates.
- The vertical order of the In the Field Set list reflects the display order in the Snapshot. Headline fields, if any, show at the top of the Snapshot under the student's name. All other fields display below the item counters.
- Formatting is optimized for the type of data in the field. Lookup field values render as hyperlinks. Rich text area fields retain their formatting, which means you can include images in the Snapshot—icons, thumbnails, badges, even animated GIFs!
- Fields that don't have a value don't appear in the Snapshot—except checkboxes, which show even if the box is not selected.
- Encrypted fields aren't supported.
- The field set can have up to 25 fields through lookup relationships. Fields can only span one level away from the entity.

## Use a Student's Chosen Full Name in the Snapshot

By default, the Student Snapshot shows the first and last name from the student's Contact record, which tends to be the student's legal name. However, you can show a student's chosen full name instead. The chosen full name is the name the student prefers, which could differ from their legal name.

1. From Setup, in the Quick Find box, enter Custom Settings, then select **Custom Settings**.
2. Next to SSH Hierarchy Settings, click **Manage**.
3. Click **Edit**.
4. In the Chosen Full Name Field, enter the API name of the field you're using for a chosen name. For example, enter hed\_\_Chosen\_Full\_Name\_\_c to use the Chosen Full Name field provided in EDA and K-12 Architecture Kit. The value of your selected field needs to include the student's salutation, first name, last name, suffixes, and so on.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note When Salesforce is licensed and configured for student users and Experience Cloud sites, the chosen full name also shows in the Attendee Snapshot in the Appointment Manager. If you want support staff to also see the student's chosen full name elsewhere in Student Success Hub, you'll need to update the layouts, related lists, and fields where it appears in the app. You can also consider mapping student legal names to a custom field. Deciding where else to display the chosen name is entirely up to you. Here are some ideas.

- Contact page layout
- Contact search layouts
- Fields on the Contacts related list
- Compact layouts, such as the one used by the highlights panel on the Student Record Case
- Fields on actions, such as the one used by the Related Record component that displays a student's Contact Details on the Student Record Case (sometimes you need to create a new update action)
- Other layouts that display the Contact Name, such as Program Enrollment and other EDA and K-12 Architecture Kit layouts. Sometimes you need to use a formula field or other method to populate the chosen name field on certain objects.

## Add Student Photos to the Snapshot

Student Success Hub allows you to add photos to the Snapshot so that support staff have a picture of the student to go with the name.

First, define the field on the Contact object that will contain the photo—or more precisely, that will contain the ID of the latest document version (Content Version) of the photo.

1. From Setup, in Object Manager, select **Contact**.
2. Select **Fields & Relationships,** then click **New**.
3. For Data Type, select **Text**, then click **Next**.
4. For Field Label, enter a value such as Student Photo. The Field Name is automatically populated with Student\_Photo.
5. For Length, specify 18, then click **Next**.
6. Make sure the field is visible on the System Administrator and support staff profiles, then click **Next**.
7. Include the Student Photo field on any Contact page layouts you use.
8. Save the field.

Next, tell the Student Snapshot to use your newly created field to retrieve the photo.

1. From Setup, in the Quick Find box, enter Custom Settings, then select **Custom Settings**.
2. Next to SSH Hierarchy Settings, click **Manage**.
3. Click **Edit**.
4. In the Contact Photo File ID Field, enter the API name of the field on the Contact object that you're using to contain the photo's Content Version. For example, enter Student\_Photo\_\_c.
5. Save your changes.

Now that Student Success Hub is configured to find student photos for the Snapshot, upload photos for it to use and associate each photo with the correct student Contact record. For best results, use photos with a 1:1 (square) aspect ratio.

### Upload photos to the Contact Record

BULK UPLOAD

To upload photos in bulk—such as to use the photos from your institution's Student Information System (SIS) or Student ID system—use Data Loader to insert the files to the Content Version object and to associate each photo with the correct Contact record. For instructions, see [Insert files with Data Loader](https://help.salesforce.com/articleview?id=000314772&type=1&mode=1) in Salesforce Help. And watch the Salesforce How-To Series video: [How to Insert Files with Data Loader](https://www.youtube.com/watch?v=r0zLAd3mEsM)

SINGLE UPLOAD

To upload a single photo for a single student—say, for testing—go to the student's Contact record. On the Files related list, click Upload Files and upload a .gif, .png, or .jpg image for the record. For more information, see [Attach Files to Records](https://help.salesforce.com/articleview?id=experience.collab_files_attach_records.htm&type=5) in Salesforce Help. Find the uploaded photo's Content Version by using Data Loader or by running a SOQL query, and enter it in the Student Photo field you created on the Contact object.

### Upload photos to the Contact Record

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note When Salesforce is licensed and configured for student users and Experience Cloud sites, if a student has uploaded a profile picture _and_ you have configured a Salesforce File to use as a photo, the Salesforce File overrides the profile picture and shows in the Snapshot. If there's no profile picture and no Salesforce File, a placeholder icon shows.

## Customize the Item Counters in the Snapshot

The counters that appear by default in the Student Snapshot on the Student Record Case page depend on the Student Success Hub version that you install.

In SSH for higher ed, the default Snapshot shows the number of incomplete Tasks, the number of unresolved Alerts, and the number of upcoming scheduled appointments for the student.

In In SSH for K-12, the default Snapshot shows the number of unresolved Alerts and the number of open Success Plans for the student.

You can show up to three counters and choose the information they show.

- Alerts
- Appointments
- Success Plans
- Tasks

Of course, your institution's Salesforce must be licensed and configured for student users and Experience Cloud sites in order for the Appointments and Tasks counters to show data. And support staff must have the necessary permissions to view the selected objects in order to see the counters. For details, see [Configure K-12 Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_k12_configure.htm&release=264.0.0&type=5 "Give K-12 support staff the object and field permissions they need to work in Student Success Hub.") and [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.")

1. In Student Success Hub, open a Student Record Case record.
2. Click the Setup icon and select **Edit Page**.
3. Select the Student Snapshot in the Lightning page canvas.
4. In the component's properties pane, select the items you want to show (up to three). To not show any counters in the Snapshot, deselect all options.
    
    Show Appointment Information
    
    If selected, the Student Snapshot shows the number of upcoming appointments and the date of the student's last appointment.
    
    Show Tasks
    
    If selected, the Student Snapshot shows the number of incomplete Tasks assigned to the student.
    
    Show Alerts
    
    If selected, the Student Snapshot shows the number of unresolved Alerts associated with the student.
    
    Show Success Plans
    
    If selected, the Student Snapshot shows the number of open Success Plans associated with the Student Record Case, including both published and non-published Success Plans.
5. Save your changes and exit Lightning App Builder.

Your changes appear on the Student Snapshot on the Student Record Case.

## Show the Snapshot on Lightning Record Pages for Other Case Types

The Student Snapshot shows data related to the student's open Case record, but the data—and the component—can be shown on page layouts for other Case record types.

For example, maybe you'd like to see it on Cases your institution uses to track IT tickets. If so, you can add the Student Snapshot to the Lightning page layouts for those Case record types. Remember: The Snapshot only shows data associated with Student Case Records whose Status is an Open value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note To see the data, Users who work with those Case pages must have the necessary permissions to view the objects used by the Snapshot. For details, see [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.") and [Configure K-12 Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_k12_configure.htm&release=264.0.0&type=5 "Give K-12 support staff the object and field permissions they need to work in Student Success Hub.") .

1. From Setup, in Object Manager, select **Case**.
2. Click **Lightning Record Pages** and click the page for the desired record type. For example, click **Support Queue**.
3. Click **Edit**.
4. Drag **Student Snapshot** from the Components panel to the Lightning page canvas and position it where you want it to appear.
5. If desired, in the properties pane, select different items to show in the Snapshot. Changes affect the Snapshot as it appears only on the Lightning record page you're editing, not the Student Record Case page.
6. Save your changes and exit Lightning App Builder.