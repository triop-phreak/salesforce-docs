---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adcb19580c7328be16e233784ce0be55cd63c0587d8f2965d46a45fe91f94e23
title: Keep Student Success Hub Up-to-Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_keep_up_to_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 656ada5461acb22f022f1be09d91f64cf15e5e6025fa4b750429939c230c2e94
description: Stay informed about Salesforce.org product updates and release schedule.
products:
  - Nonprofit
  - Education
release: "264"
---
# Keep Student Success Hub Up-to-Date

Stay informed about Salesforce.org product updates and release schedule.

- **[Keep Up with Student Success Hub and Salesforce Releases](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5)**  
    Keeping up with releases is an important part of being a Salesforce admin. You need to know when updates are released and what they include. You need a strategy for testing and implementing new features. And you have to stay on top of both Salesforce Platform releases and Student Success Hub releases from Salesforce.org.
- **[Learn About Student Success Hub Releases and Versions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5)**  
    We release major new versions of Student Success Hub three times a year. We also release minor updates (bug fixes and enhancements) with Core patch releases, as needed.
- **[Check Your Student Success Hub Version History](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5)**  
    Here's how to see the version of Student Success Hub that you originally installed.
- **[Set Up New Features and Activate Major Releases](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5)**  
    Here's what's new and gated in the current release, Summer '22, and what you need to do to set up these features in an existing org.

## Keep Up with Student Success Hub and Salesforce Releases

Keeping up with releases is an important part of being a Salesforce admin. You need to know when updates are released and what they include. You need a strategy for testing and implementing new features. And you have to stay on top of both Salesforce Platform releases and Student Success Hub releases from Salesforce.org.

To stay informed about updates to the Salesforce.org products you use, we recommend joining the [Education Release Readiness](https://trailhead.salesforce.com/trailblazer-community/groups/0f94s000000khocsam?tab=discussion&sort=last_modified_date_desc) group in the Trailblazer community.

For detailed information on how to keep up with releases, see:

- [Keep Up With Salesforce Releases](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_keep_up_w_rels.htm)
- [Student Success Hub Release Notes](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_keep_up_sf_rels.htm)

## Learn About Student Success Hub Releases and Versions

We release major new versions of Student Success Hub three times a year. We also release minor updates (bug fixes and enhancements) with Core patch releases, as needed.

We use the standard versioning convention in which the number to the left of the dot identifies the major release and the number to the right of the dot identifies the minor release. So for example, 2._x_ is newer than any version numbered 1._x_, and 2.24 is 21 releases newer than 2.3.

## Check Your Student Success Hub Version History

Here's how to see the version of Student Success Hub that you originally installed.

1. In Setup, search for and then select **Installed Packages**.
2. Click **SSH** and then look for the First Installed Version Number.

## Set Up New Features and Activate Major Releases

Here's what's new and gated in the current release, Summer '22, and what you need to do to set up these features in an existing org.

Complete these tasks _in your sandbox environment_. If desired, further customize the feature for your institution. Then, activate the release.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important Complete the setup tasks for all new features in each release even if you don't intend to use them. Security settings are especially critical to keep up-to-date. _Setting up new features within one major release and keeping security settings current helps to keep support staff and students from experiencing errors when they use Student Success Hub._

### Student Success Alerts

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note This feature is available with the installation of the Student Success Alerts managed package. You'll find this managed package on the SSH installation page.

Student Success Alerts (SSA) allows support staff (like faculty members or teaching assistants) to raise concerns about students in Slack. The SSA Slack app is integrated with Student Success Hub (SSH). Support staff receive the alert in SSH so they can quickly intervene to help students get back on track.

**Before You Install Student Success Alerts**

To use Student Success Alerts, you need an appropriate license. Users who have a Salesforce Platform (CRM) license, won’t need another SSH license to use SSA. For users who don’t have read and write access to SSH, (likely faculty or teaching support staff) you can give them a courtesy Identity license that will provide the access necessary to use SSA. To add Identity licenses to your SSA users, contact your Account Executive (AE).

All users also need Student Success Alerts Managed Package and Student Success Alerts Slack App permission set licenses (PSLs) and the Student Success Alerts permission set to use SSA. Work with your AE to get these two permission set licenses. The Student Success Alerts permission set is delivered with the latest managed package release.

**Install and Set Up SSA**

1. Connect Slack to Salesforce and add SSA.
2. Add the permission set licenses to users.
3. Add SSA permission set to users.
4. Invite users to the SSA app.
5. Create a Contact record for staff users
6. Create student Contact records.
7. Route alerts to support staff.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Read [Set Up Student Success Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_set_up_student_success_alerts.htm&release=264.0.0&type=5 "Set up Student Success Alerts so your support staff can create and send alerts about students directly from Slack to SSH.") for step-by-step setup instructions.

If you want to use Student Success Alerts, then you need to activate the Summer ‘22 release. If you don’t activate the Summer ‘22 release, Salesforce automatically activates it for you on the day of the next major push release (Winter ‘23).

### Calendar Sync

Support staff and admins can now sync their Student Success Hub (SSH) appointments with their Microsoft® or Google™ work calendars using Salesforce calendar sync tools.

To set up calendar sync using Einstein Activity Capture:

1. Enable Einstein Activity Capture.
2. Enable **Don’t attach ICS file for organizer** in custom SSH Hierarchy settings.
3. Users Connect their Google or Microsoft calendars to SSH.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note Read [Set Up SSH to Sync with Work Calendars](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sync_ssh_appointments_with_work_calendars.htm&release=264.0.0&type=5 "Use Einstein Activity Capture with Student Success Hub (SSH) to keep your Microsoft or Google calendar in sync with Salesforce.") for step-by-step setup instructions.

If you want to use calendar sync, then you need to activate the Summer ‘22 release. If you don’t activate the Summer ‘22 release, Salesforce automatically activates it for you on the day of the next major push release (Winter ‘23).

### Set Up the Redesigned Scheduling Wizard

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note This is a Winter '22 release feature.

In Student Success Hub higher ed orgs, the redesigned SSH Scheduling Wizard component makes it easier for students to schedule appointments with support staff. The new component replaces the previous component, which is now deprecated and renamed Deprecated - SSH Scheduling Wizard.

To set up the new component:

1. Place the SSH Scheduling Wizard component on a new page on your student portal. In the component properties panel, specify the API name of the page where you show upcoming appointments (the SSH Appointment Scheduler Component). This page opens when a student successfully schedules an appointment using the wizard. To find the API name of a portal page, in Experience Builder, select the page in the Pages menu, click ![SSH Experience Builder Settings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_experience_builder_settings_icon.png), and look in the API Name field.
2. On existing portal pages that use or call the Scheduling Wizard, specify the API name of the page that you created with the new Scheduling Wizard component. For example, on your User Profile page, select the SSH User Profile Schedule Button component and enter the Scheduling Wizard Site Page API Name.
3. On your student profile, add Apex access to sfal.SchedulingWizardController and sfal.SchedulingWizardModel.

If the Winter '22 release is activated and you haven't completed these steps, then when a student clicks Schedule an Appointment, the new wizard displays in a window. When the student successfully schedules an appointment using the new component in the window, the appointment confirmation card doesn't include the View Upcoming Appointments button. So students can still schedule appointments, but they won't benefit from the full functionality of the new component.

For more information about the wizard, see [Student Portal Components](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_components.htm&release=264.0.0&type=5 "Learn about the custom Lightning components you can use in a Student Success Hub student portal.").

### Set up Alert Mass Actions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note This is a Winter '22 release feature.

Support staff can use mass actions to create multiple Cases or Success Plans for multiple students from selected Alerts.

To make the new Alert mass action buttons available to your staff:

1. Give support staff access to an Apex class that the buttons use, sfal.CasesFromAlertsController. For instructions, see [Assign Apex Class Access to the K-12 Support Staff Profile](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_apex_assign_staff_k12.htm&release=264.0.0&type=5 "Grant K-12 support staff access to required Apex classes.") or [Assign Apex Class Access to the Higher Ed Support Staff Profile](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_apex_assign_staff_hed.htm&release=264.0.0&type=5 "Give higher ed support staff access to the required Apex classes to use Student Success Hub.").
2. Confirm that support staff have the necessary field-level security permissions for Alerts and Cases. For details, see [Configure K-12 Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_k12_configure.htm&release=264.0.0&type=5 "Give K-12 support staff the object and field permissions they need to work in Student Success Hub.") or [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.").
3. Add the buttons to Alerts list views and to related lists on the Student Record Case page. For instructions, see [Set Up Mass Actions for Alerts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_alerts_mass_actions.htm&release=264.0.0&type=5 "Set up your support staff to use mass action buttons to create Cases and apply Success Plans for multiple Alerts.").

If you set up mass actions for Alerts but don't activate the Winter '22 release, then support staff will see the Create Case and Apply Success Plan buttons on Alerts list views and on the Alerts related lists on the Student Record Case page, but the buttons won't work.

### Set Up the Installation Manager

The Installation Manager on the SSH Settings page lets you deploy optional, unmanaged metadata to your org. Make sure that you, as an admin, have access to it. From Setup:

1. Edit the System Administrator profile, click System Permissions, then select **Customize Application**.
2. Edit the System Administrator profile, click Apex Class Access, then add sfal.InstallerAuthorizationController, sfal.InstallerTypeSelectionController, and sfal.SalSettingsController to the list of Enabled Apex Classes.
3. Search for and then select Remote Site Settings. Click **Edit** for the Tubular remote site, select **Active**, and save your changes.

For more information about the Installation Manager, see [Add Metadata to Your Student Success Hub Org](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_metadata.htm&release=264.0.0&type=5 "Use the Installation Manager in the Student Success Hub app to add unmanaged metadata to your org.").

### Activate the Release

When you are ready to activate the release in your sandbox environment, perform these steps:

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important Set up gated features and activate the current release before the next major release. When we push the next major release to Sandbox, we activate the current release on all sandboxes that are still on the previous release.

1. In the Student Success Hub app, go to the SSH Settings page.
2. On the Release Manager tab, click **Activate Current Release**.
3. Verify that everything works as expected in the sandbox.
4. Repeat the setup tasks and activate the release in production.