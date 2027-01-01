---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 773200b92a23e465242f899879c7d393ae0ba5dbde3695a9a990ec1d3ff2231d
title: Assign Apex Class Access to the Higher Ed Support Staff Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_apex_assign_staff_hed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_apex_assign_staff_hed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3ef5720bdcc444347829ff703220edb5ef08283814de23049f489a132462e76
description: Give higher ed support staff access to the required Apex classes to use Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Assign Apex Class Access to the Higher Ed Support Staff Profile

Give higher ed support staff access to the required Apex classes to use Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

To use Student Success Hub custom components, your support staff members need access to the Apex classes that control the components. Otherwise, they (and you) may encounter errors trying to do things like scheduling appointments or applying Success Plans.

Unless otherwise noted, Student Success Hub assigns Apex class access to the support staff profile and to the support staff permission set included with Student Success Hub.

1. From Setup, search for and then select **Profiles**.
2. Click the Profile Name for your higher ed support staff.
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

## AlertsAppointmentsQueuingPredictionSuccess PlansGeneral

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note If you're using front-desk appointment scheduling, grant access to some Apex classes for your front-desk staff users when you [set up front desk appointment scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5 "Complete these tasks to get front-desk appointment scheduling up and running in your Student Success Hub org.").

- sfal.ActivationController
- sfal.FeatureGateController

- sfal.ApplySuccessPlan

- sfal.AppointmentPredictionController

- sfal.QueueCaseActionsController
- sfal.QueueQuickAddController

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
- sfal.ApptUtilityLineItemController
- sfal.ContactCardController
- sfal.CreateTaskMassActionController
- sfal.EmailEditor\_CTRL
- sfal.NewEventButtonController
- sfal.OneOffAvailabilityEditorController
- sfal.SendEmailMassActionController
- sfal.WalkInCreateController

- sfal.CasesFromAlertsController