---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dacf54e3f8ef748aecec9d468dae7cd8f9d4629ecac4c34cad83b9e24a398048
title: Set Up Life Sciences Next Best Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_actions_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_actions_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bbb9f47ebd14b5b2194d5fa0babe62eb9107e11e79c25a691afa02cfd5f6887
description: Configure the required trigger handlers, user permissions, and actions. Users can create visits or send emails directly from the Next Best Action component. The app shares recommendations by territory and tracks completed actions. Users can create visits or send emails directly from the component.
products:
  - Life Sciences
release: "264"
---
# Set Up Life Sciences Next Best Actions

Configure the required trigger handlers, user permissions, and actions. Users can create visits or send emails directly from the Next Best Action component. The app shares recommendations by territory and tracks completed actions. Users can create visits or send emails directly from the component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100314e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100314e66 ">To set up next best actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100314e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Turn on these trigger handlers to support sharing and status synchronization.
    
    1. Turn on TerrAcctRcmdActionSharingHandler to share Territory Account Recommended Action records based on territory access.
    2. Turn on TerrAccRcmActStatusUpdateHandle to update the recommendation record when sales reps create a visit from a next best action, associating the visit with the recommendation and updating the status.
    
    For more information, see [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.") and [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.").
2. Grant users access to these Apex classes. Without access to these classes, users can't take recommended actions from the component.
    1. Give users access to lsc4ce.LogACallController.
    2. Give users access to lsc4ce.NextBestActionsController.
    3. Give users access to lsc4ce.VisitCreationCallbackController.
3. Assign these permission sets to let users access the component and create visits and send emails.
    1. Assign Industries Visit.
    2. Assign Life Sciences Commercial User.
    3. Assign Life Sciences Field Sales Representative.
    4. Assign Life Sciences Core.
4. Set up action types.
    1. Make sure that you configure [Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management.htm&type=5&language=en_US) so that users can create visits.
    2. Make sure that you configure [Emails and Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email.htm&type=5&language=en_US) so that users can send Life Sciences email records.
5. Configure the first day of your work week in Planner settings so that Life Sciences Next Best Action provides accurate weekly recommendations based on your configured work week. Set the start of your scheduling cycle in Planner settings.
    
    For more information, see [Configure Calendar Parameters](https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_parameters_setup.htm&type=5&language=en_US).
6. Provide recommendation data. Life Sciences Next Best Action shows records from the Territory Account Recommended Action object. Provide recommendation records by manually creating Territory Account Recommended Action records or integrating your own recommendation model to create records automatically.
    
    Only accessible and active recommendation records appear in the Next Best Action component.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management.htm&release=264.0.0&type=5 "Use Visit Management to plan, execute, and record visit details while meeting compliance requirements. Your users can seamlessly share content, distribute samples, and capture signatures across both mobile app and desktop site.")
- [Emails and Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email.htm&release=264.0.0&type=5 "Configure email templates and fragments that streamline email communication between sales reps and healthcare professionals (HCPs). Manage and capture consent to help make sure that your organization meets relevant compliance requirements, and monitor email analytics to optimize campaign performance. Sales reps can send emails to HCPs by using preapproved templates throughout Life Sciences Cloud for Customer Engagement and the Life Sciences Cloud mobile app.")
- [Configure Calendar Parameters](https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_parameters_setup.htm&release=264.0.0&type=5 "Customize the calendar experience by configuring the parameters for the calendar display, account search, business hours, routines, and event indicators. You can apply these settings across your organization or to specific user profiles.")