---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f020f6c8500b6b4d6d80d556aa47f51b76140ccc1953bd54e57decaad0a1b7
title: Assign Apex Class Access to the System Admin Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/assign_apex_class_access_for_the_system_admin_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.assign_apex_class_access_for_the_system_admin_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1d462155907f8df7773d3dcc7f73c3c477585f3169a202af520086db5abb0e
description: Grant system admins access to the required Apex classes.
products:
  - Nonprofit
  - Education
release: "264"
---
# Assign Apex Class Access to the System Admin Profile

Grant system admins access to the required Apex classes.

To use Student Success Hub custom components, your system admins need access to the Apex classes that control the components. Otherwise, they (and you) may encounter errors trying to do things like scheduling appointments or applying Success Plans.

Unless otherwise noted, Student Success Hub assigns Apex class access to the System Admin profile and permission set included with Student Success Hub.

1. From Setup, search for and then select **Profiles**.
2. Click the Profile Name for your system admin staff.
3. Click **Apex Class Access**.
4. Confirm that these Apex classes are listed. If necessary, click **Edit** and move any missing classes to the Enabled Apex Classes list. Then, save your changes.

## SSH Student Case Record

- sfal.AddSuccessTeamMemberController
- sfal.AddTeamMemberDataProviderController
- sfal.AdviseeContactCardController
- sfal.AdviseeSuccessTeamController
- sfal.AlertRelatedListController
- sfal.RemoveSuccessTeamMemberController
- sfal.SuccessPlanRelatedList
- sfal.SuccessPlanUpdateTasksController
- sfal.TaskRelatedListController

## Alerts

- sfal.CasesFromAlertsController

## Appointments

- sfal.AddSuccessTeamMemberController
- sfal.AdviseeLookupController
- sfal.AdviseeLookupControllerWithNonUsers
- sfal.AdvisingHoursEditorController
- sfal.AdvisingPoolSchedApptController
- sfal.AdvisorApptSettingsController
- sfal.AdvisorLookupController
- sfal.AdvisorProfileSettingsController
- sfal.AppointmentAgendaViewModel
- sfal.AppointmentAttendeesListController
- sfal.AppointmentCancelController
- sfal.AppointmentCreatePromptController
- sfal.AppointmentEditController
- sfal.AppointmentLocationFormController
- sfal.AppointmentLocationListViewCtrl
- sfal.AppointmentUtilityController
- sfal.ApptActionsController
- sfal.ApptActionsQuickAction

## Appointments

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note By default, Student Success Hub doesn't add ApptActionsQuickAction to the System Admin profile. However, it's required if you [create custom quick actions for appointments.](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5 "Complete these tasks to make it easier for support staff to create appointments and see the data they need on Appointment records.")

- sfal.ApptUtilityLineItemController
- sfal.BookingWizardController
- sfal.ContactCardController
- sfal.CreateTaskMassActionController
- sfal.EmailEditor\_CTRL
- sfal.NewEventButtonController
- sfal.OneOffAvailabilityEditorController
- sfal.SchedulingWizardController
- sfal.SendEmailMassActionController
- sfal.WalkInCreateController

## Installer

- sfal.InstallerAuthorizationController
- sfal.InstallerTypeSelectionController
- sfal.InstallPlansController

## Queuing

- sfal.QueueCaseActionsController
- sfal.QueueQuickAddController

## Prediction

- sfal.AppointmentPredictionController

## Success Plans

- sfal.ApplySuccessPlan

## General

- sfal.ActivationController
- sfal.FeatureGateController
- sfal.ReleaseGateController
- sfal.SalSettingsController

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note If you're using front-desk appointment scheduling, grant access to some Apex classes for your front-desk staff users when you [set up front-desk appointment scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5 "Complete these tasks to get front-desk appointment scheduling up and running in your Student Success Hub org.").