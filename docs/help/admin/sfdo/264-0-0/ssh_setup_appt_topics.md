---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a9cff7659b3963ac3f9ba1d55ed7adbf23d87a3c32c0a1cdc018857607dee4b
title: Set Up Appointment Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_appt_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425f1bf6daafccfd77a63ec1d0167b7390f1b59d02ec5776131f8326f4ab524b
description: Complete these tasks to get appointment topics up and running in your Student Success Hub org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Appointment Topics

Complete these tasks to get appointment topics up and running in your Student Success Hub org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Appointment Topics Release Information](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    The appointment topic objects—Topic, Role Topic Setting, and User Topic Setting—were released with Student Success Hub 2.17. The Queue Topic Setting object was released with Student Success Hub 2.22.
- **[Set or Verify Object and Field Permissions for Appointment Topics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    Update your profiles with object and field permissions for the Topic, Role Topic Setting, and User Topic Setting objects. If you're using queue management, update your profiles for the Queue Topic Setting object, too.
- **[Configure Sharing Settings for Appointment Topics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    Make sure you update your default org-wide sharing settings for the Topic objects.
- **[Add Topics to the App Navigation Menu](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    For convenience, add the Topic item to the app navigation menu.
- **[Create and Edit Appointment Topics and Subtopics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    Create and edit appointment Topics, including their User Topic Settings and Role Topic Settings, from the Student Success Hub app.
- **[Create and Edit Queuing Topics and Subtopics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5)**  
    Topics and Subtopics that are used with the queue management support model are stored in the Queue Topic Setting object, which has a child relationship to the Topic and Support Pool objects. As a result, Queue Topic Settings are available only to Support Pools that use queue management, and not to individual support staff members who use a queue to manage walk-in hours.

## Appointment Topics Release Information

The appointment topic objects—Topic, Role Topic Setting, and User Topic Setting—were released with Student Success Hub 2.17. The Queue Topic Setting object was released with Student Success Hub 2.22.

To get appointment topics up and running in your org, complete the tasks in this article.

Unless otherwise noted at the beginning of the task, all setup tasks are required regardless of the version of Student Success Hub that you originally installed. If you don't know which version you started with, see [Keep Student Success Hub Up-to-Date](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5 "Stay informed about Salesforce.org product updates and release schedule.").

## Set or Verify Object and Field Permissions for Appointment Topics

Update your profiles with object and field permissions for the Topic, Role Topic Setting, and User Topic Setting objects. If you're using queue management, update your profiles for the Queue Topic Setting object, too.

As part of setting object permissions, check the Tab Settings for the Topic object. Give tab access only to profiles that you want creating records.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)

Tip To help you maintain Topic settings, consider creating a permission set with Create and Edit permissions and field-level security for the objects, then assign it to a few trusted users.

See [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.") and [Configure Student Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_configure.htm&release=264.0.0&type=5 "Give students the object and field permissions they need to use Student Success Hub from the portal.") for permissions requirements for the Topic objects.

## Configure Sharing Settings for Appointment Topics

Make sure you update your default org-wide sharing settings for the Topic objects.

See [Student Success Hub Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5 "Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.").

## Add Topics to the App Navigation Menu

For convenience, add the Topic item to the app navigation menu.

See [Set Up Student Success Hub App Basics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_app_basics.htm&release=264.0.0&type=5 "Complete these tasks for basic configuration of your Student Success Hub app.").

## Create and Edit Appointment Topics and Subtopics

Create and edit appointment Topics, including their User Topic Settings and Role Topic Settings, from the Student Success Hub app.

This task is completed typically by Student Success Hub administrators, but support staff can also complete this task if they have the right permissions.

Let's first make sure that you understand how the Topic objects work together.

![A Topic record showing the Subtopics, User Topic Settings, and Role Topic Settings related lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_custom_topic_relationships.png)

- The Topic object is where you specify the topic of discussion for an appointment. You create a parent Topic (1) and, optionally, child Topics, which are listed in the Subtopics related list (2). Throughout Student Success Hub, Subtopics are available in picklists and appear in related lists and Lightning components only if they're defined for a parent Topic. Otherwise, only the parent Topic appears for selection.
- The User Topic Setting object is where your support staff members' individual settings per Topic get saved. For example, an appointment duration that varies for each Topic. (3)
- The Role Topic Setting object lets you associate case team member roles with Topics. This association determines who shows as available for a specific appointment Topic when students schedule an appointment. (4)
- If you're using queue management, the Queue Topic Setting object lets you associate Support Pools with Topics. This association ensures that only the Topics relevant to a queue are available to staff managing the queue.

Here's how to create a Topic and its associated settings.

1. In the Student Success Hub app, select **Topics** from the app navigation menu. If you don't see Topics, see [Set Up Student Success Hub App Basics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_app_basics.htm&release=264.0.0&type=5 "Complete these tasks for basic configuration of your Student Success Hub app.").
2. To create a Topic, click **New**. To edit a Topic, select one from the list view.
3. Specify the appropriate fields.
    
    Topic Name
    
    Topic Names can be general or specific, such as Academic or Degree Planning.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
    
    Tip We recommend that you limit the name to 25 characters. Names longer than 25 characters get truncated in the Appointment Wizard.
    
    Sort Order
    
    Control a Topic's display order within the Topic picklist, such as forcing a topic named Other to display last.
    
    Parent Topic
    
    If the Topic is a parent Topic, leave this field blank. If the Topic is a child Topic, search for and select the parent Topic.
4. Save the Topic.
5. To see a list of the Topic's related Subtopics, User Topic Settings, and Role Topic Settings, click **Related** on the Topic's record page. If you're using queue management, you also see Queue Topic Settings.
6. To create associated records for the Topic, click **New** on a related list.
    
    For Subtopics, specify the appropriate Topic fields.
    
    For User Topic Settings, it's recommended that you not enter the values here. Instead, have support staff specify them in their individual availability settings.
    
    Setting ID
    
    An auto-generated ID for this record.
    
    User
    
    A lookup to the associated support staff User record.
    
    Topic
    
    This field is auto-filled with the associated Topic.
    
    Default Appointment Duration
    
    The default appointment duration in minutes for the Topic and User.
    
    For Role Topic Settings, specify the appropriate fields.
    
    Setting ID
    
    Leave this field blank. It's an auto-generated ID for this record.
    
    Role Name
    
    The name of the case team member role associated with the setting. Match the exact spelling and casing of the Member Role Name from the associated Case Team Member Role record. For more information, see [Set Up Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5 "Complete these tasks to get success teams up and running in your Student Success Hub org.").
    
    Topic
    
    This field is auto-filled with the associated Topic.
7. Save your changes.

## Create and Edit Queuing Topics and Subtopics

Topics and Subtopics that are used with the queue management support model are stored in the Queue Topic Setting object, which has a child relationship to the Topic and Support Pool objects. As a result, Queue Topic Settings are available only to Support Pools that use queue management, and not to individual support staff members who use a queue to manage walk-in hours.

Queue Topic Settings allow you to restrict the topics that appear for a specific Support Pool. So, for example, when a staff member adds someone to the Career Services Support Pool queue, they don’t see Financial Aid topics cluttering the list of available Career topics. Queue Topic Settings also let you make topics available to a queue but not to students who are scheduling appointments using the Scheduling Wizard. For example, a Student ID Request might be a common service for a one-stop shop, but not something commonly addressed during scheduled appointments.

Before you create Queue Topic Settings, we recommend that you first create the regular Topics and Subtopics eligible for use with Support Pool queues. Then it's easy to map the Topics and Subtopics to their respective Support Pools. This mapping determines the Topic and Subtopic picklist values that appear when adding someone to a queue. The Queue Topic Setting mapping is flexible and, as with regular Topics and Subtopics, the display of picklist values is guided by this logic:

- A Topic can exist and appear without a Subtopic.
- A Subtopic appears only when a parent Topic is defined.

To help illustrate the logic, here's a table with some example data and the resultant behavior in the Add to Queue form.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22014e563">
                <p style="margin-bottom:0;">Topic</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22014e569">
                <p style="margin-bottom:0;">Parent Topic</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22014e575">
                <p style="margin-bottom:0;">Topic Mapped to a Queue Topic Setting?</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22014e581">
                <p style="margin-bottom:0;">Picklist Behavior in Add to Queue Window</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Academic</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">&nbsp;</td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">The Topic picklist includes Academic. When
                  Academic is selected, the Subtopic picklist appears.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Degree Planning</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">
                <p style="margin-bottom:0;">Academic</p>
              </td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">When Academic is selected as the Topic, Degree
                  Planning doesn't show as an available Subtopic.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Course Authorization</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">
                <p style="margin-bottom:0;">Academic</p>
              </td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">When Academic is selected as the Topic, Course
                  Authorization shows as an available Subtopic.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Student ID Request</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">&nbsp;</td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">The Topic picklist includes Student ID Request.
                  When selected, the Subtopic picklist doesn't appear.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Replacement Card</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">
                <p style="margin-bottom:0;">Student ID Request</p>
              </td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">Replacement Card doesn't show as a Subtopic
                  because even though it has a parent Topic mapped to the queue, the
                  Subtopic itself isn't mapped to the queue.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">General Question</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">&nbsp;</td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">The Topic picklist includes General Question. When
                  selected, the Subtopic picklist doesn't appear.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Billing</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">&nbsp;</td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">The Topic picklist doesn't include Billing.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e563 ">
                <p style="margin-bottom:0;">Financial Hold</p>
              </td>

              <td data-label="Parent Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e569 ">
                <p style="margin-bottom:0;">Billing</p>
              </td>

              <td data-label="Topic Mapped to a Queue Topic Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e575 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Picklist Behavior in Add to Queue Window" class="slds-cell-wrap" style="vertical-align:top;" headers="d22014e581 ">
                <p style="margin-bottom:0;">Financial Hold doesn't show as a Subtopic because
                  the parent Topic isn't mapped to the queue.</p>
              </td>

            </tr>
          </tbody>
        </table>

You create Queue Topic Settings using the related list on either a Topic record page or a Support Pool record page. When you set up queue management, specify your Queue Topic Settings right after you set up the Support Pool. Let's try it that way.

1. In the Student Success Hub app, select **Support Pools** from the navigation menu.
2. Select the Pool for which you want to create Queue Topic Settings (for example, Career Services), and click the **Related** tab.
3. In the Queue Topic Settings related list, click **New**.
4. Click in the **Topic** field and either:
    
    1. Select an existing Topic, or
    2. Select **New Topic** and then specify a Topic Name and, optionally, a Sort Order and a Parent Topic. For details on the fields see [Set Up Appointment Topics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5 "Complete these tasks to get appointment topics up and running in your Student Success Hub org.").
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
        
        Note Only parent topics show in the Topic picklist.
5. Save the Topic and then save the Queue Topic Setting.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)

Tip If you have several existing Topics that you want to map to Queue Topic Settings, it's easier to start from the Topics page. Click the Topic name, then click the **Related** tab on the Topic record page and create records from the Queue Topic Settings related list.

Queue Topic Settings have a child relationship to Topics and Support Pools. This relationship means that you can't edit the Topics from the Queue Topic Settings related list on a Support Pool record page or from the Queue Topic Settings page. To edit a Queue Topic Setting, go to the Topics page and select **Edit** from the record's action menu.

You can, however, delete a Queue Topic Setting from anywhere you can access a Queue Topic Setting record. Locations include the Topics page, the Queue Topic Settings page, and the Queue Topic Settings related list on the Topic or Support Pool record page.