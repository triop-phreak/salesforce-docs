---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2401b39255c8ad6238718bf0c5645a1b3d5d2f7edca0fdbc5aad9825b92bae3
title: Event Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7be7b75d8e87020569c902c635bf07142a5c6cc8b7f45190fa99ef0f5386b90f
description: Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.
products:
  - Life Sciences
release: "264"
---
# Event Management Workflow

Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224719e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224719e68 ">To create a workflow stage, path, and action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224719e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Built on the Generic Workflow Configuration, the Managed Event workflow offers a structured framework for executing various event types, such as speaker events, representative-led events, and healthcare professional sponsorship events. The workflow also offers flexible customization options so that admins can tailor the workflow according to the organization’s unique needs.

The Managed Event object is different from the standard Salesforce activity Event object. Life Sciences workflows use their own progress component. Standard Salesforce Path setup and key-field limits don't apply to this component.

## Types of Events in Event Management

A speaker event is a company-hosted event where a healthcare professional, contracted by the company, delivers approved educational or promotional content to other HCPs. The pharma company plans and controls the event logistics, content, and compliance requirements. Speaker events are highly regulated and require formal approvals, speaker contracts, attendance capture, and post-event reconciliation. Speaker events are typically used for structured education and require detailed spend tracking and transparency reporting.

A rep-led event is a company-hosted meeting led by a sales representative, without a paid external speaker. The rep presents approved materials directly to HCPs in a smaller, less formal setting. Unlike a standard visit or call, which typically involves a one-on-one interaction and no reportable transfer of value, Rep-Led Events may include meals or other items that require transfer-of-value reporting. Rep-Led Events are commonly used for product updates, disease-state education, or relationship-building interactions.

An HCP sponsorship event occurs when a pharma company provides financial support for an HCP to attend a third-party event that the company does not organize or control, such as a medical congress or conference. The company does not manage the agenda, content, or speakers and does not host the event. Sponsorships require rigorous compliance review, approvals, and transparency reporting, but do not involve attendee sign-in, surveys, or event execution by the company.

Configure the lifecycle to match the event process. A speaker event, rep-led event, or sponsorship can use different statuses, role conditions, and actions. Event Management doesn't require every event to follow the same sequence of status labels.

For example, a workflow can use Draft, Pending Approval, Approved, and Completed, with Canceled as an alternative outcome. These are example configuration values, not a description of the workflow supplied with every release. You can include other stages when your process requires them.

The progress component shows the current status. Configure workflow actions to move an event between statuses. An event's status doesn't independently determine which users can edit it or which actions are available; those permissions depend on the applicable workflow operations and conditions, together with Salesforce access.

An event is concluded only when its status is included in the Concluded Event Status values configured in the Admin Console. Every other value means not concluded. Configure this setting explicitly, including how you want cancelation to be treated. For more info, see [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.").

## Event Workflow

A workflow path connects the Managed Event object, a record type and the Status values used for that record type. Configure operations for each stage, then assign the conditions, record permissions and actions that apply to each operation.

 
| Configuration | What it controls |
| --- | --- |
| Status values | The stages available to the workflow. Use the existing Status field in the Managed Event object. |
| Stage operation | Create, edit, and delete permissions, and the actions available when its conditions match. |
| Operation priority | Which operation takes precedence when more than one matches. |
| Child stage operation | Create, edit, and delete permissions for records of a related child object. |
| Workflow action | A status update or another configured action, such as opening the email or survey component. |
| Checklist script | Customer-authored readiness information shown from the information icon on an Update Record action. |
| Validation script | Customer-authored business checks performed when a workflow action runs. |

Salesforce object permissions, field access and record access still apply. A participant role such as Organizer or Approver doesn't replace these access requirements.

When customizing the supplied workflow, retain its Managed Event Default Operation at each stage. Assign role-specific actions to the operation whose conditions match the intended users. For example, assign an organizer's survey action to the organizer operation, rather than to the default operation used for other users.

Event button-visibility conditions support EventMgmtParticipantType.StandardType, EventMgmtParticipantType.Type, EventMgmtParticipantRole.StandardRole and EventMgmtParticipantRole.Role. Custom fields aren't supported for these button-visibility checks. Custom values in the supported Role or Type fields are different from custom fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Stage operation conditions that check for button visibility only support the following standard fields:

- EventMgmtParticipantType.StandardType
- EventMgmtParticipantType.Type
- EventMgmtParticipantRole.StandardRole
- EventMgmtParticipantRole.Role

Button visibility checks don't support custom fields.

## Before You Configure the Workflow

- Complete [the setup tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org."), including user access, participant-role setup and the required trigger handlers.
- Activate the StagePathPermissionsHandler, ColleagueSurveySharingHandler and SurveyInvitationSharingHandler trigger handlers for the workflow capabilities that use them. See [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").
- Configure values for the Managed Event's Status field and make the required values available to each intended record type.
- Configure the Concluded Event Status field in the Event Management [org-level settings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.").
- [Add the Life Sciences Event Workflow component](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US) to the Managed Event Lightning record page.
- Define actions, operations, conditions, and any customer-authored scripts. Configure an applicable workflow for every record type that users need.
- Activate the intended workflow and test it with the users who will run it.

For more information, see [Configure Life Sciences Workflow Paths](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_path.htm&release=264.0.0&type=5 "Create workflow paths for each object and record type to meet your business needs. At each stage of the record’s lifecycle, define user permissions and the actions that users can take.") and [Considerations for Life Sciences Workflows](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_considerations.htm&release=264.0.0&type=5 "When you configure a Life Sciences workflow, keep these considerations in mind.").

## Approval, Guidance and Record Fields

A separate Salesforce approval process or flow approval isn't required for the Life Sciences event workflow. Configure the event roles, actions, and status outcomes required by your process. You can add the native Salesforce approval process as a separately configured integration; an Event Approver participant role isn't a native approval work-item assignment.

However, note that,native Salesforce approvals, such as a Flow Approval Process or Flow Orchestration, can be approved or rejected only on the web. Approval Work Items and Orchestration Work Guide components aren't available on mobile.

The workflow doesn't provide configurable per-stage Guidance for Success. Use customer-authored checklist scripts for action-related readiness information and validation scripts for blocking checks. Event Management doesn't supply event readiness checks. Other built-in data-integrity and compliance validations continue to apply. See [Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts.htm&release=264.0.0&type=5 "Custom scripts are programmatic tools for data validation across workflow management and visit management in Life Sciences Customer Engagement. Custom scripts are supported on desktop and both online and offline in the Life Sciences Cloud mobile app.").

The workflow has no key field display. Configure event details through the Managed Event record page and its layouts. A maximum number of workflow key fields is therefore not applicable. See [Create a Lightning Record Page for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5 "Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.").

## Create the Managed Event Email Workflow Action

To enable sales reps to send email invites to participants, configure the Managed Event Email workflow action. Based on your organization’s needs, tailor and customize the workflow action as needed.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Workflow Configuration tile.
3. In the left navigation pane, select **Workflow Actions**.
4. Click **New**, and then select **Open Component Action**.
5. Enter the following details.
    1. In Action Name, enter Email Participants.
    2. In Button Label, enter Email Participants.
    3. For Object, select **Managed Event**.
    4. For Component Name, enter lsc4ce:mngEventParticipantEmailing.
6. Make changes to the component parameters as needed. For example, to only send emails to participants who have accepted the invite, enter {"participantResponses":\["Accepted"\]}.
7. Save your changes.

As the next step, add the workflow action to the post-approval stage of the event creation.

## Create the Surveys Workflow Action

To help sales reps share surveys with the event participants, configure the Managed Event Survey open component type workflow action. Make changes to the workflow action properties as per your organization’s needs.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Workflow Configuration tile.
3. In the left navigation pane, select **Workflow Actions**.
4. Click **New**, and then select **Open Component Action**.
5. Enter the following details.
    1. In Action Name, enter Launch Survey.
    2. In Button Label, enter Launch Survey.
    3. For Object, select **Managed Event**.
    4. For Component Name, enter lsc4ce:LaunchSurveyModal.
6. Optionally, customize the Launch Managed Event Survey action. In Component Parameter, enter `{"enableRetake":true,"surveyNames":["dreamforce_survey"]}`.
7. Save your changes.

As the next step, add the workflow action to the completed stage of the event.

## Customize the Workflow Path

Tailor the workflow path according to your organization. Also, choose where you want to configure the workflow actions that launch surveys, email participants, and create visits. For example, send the email invite in the draft stage of the workflow, create the visit during the event, and launch the survey at the end of the event.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Workflow Configuration tile.
3. In the left navigation pane, select **Workflow Paths**, and click **Managed Event Workflow**.
4. Add the Launch Managed Event Survey action to the workflow stage in which users can take the survey.
    1. Select the stage that represents the event completion status.
    2. Under Stage Operations, select **Completed Managed Event Default Operation**.
    3. In the corresponding Stage Operation Action tab, click **Add Actions**, and then select **Open Component**.
    4. In the Add Action window, select **Launch Managed Event Survey**, and save your changes.
    5. Similarly, add the Managed Event Email Participant workflow action to the appropriate stage in the workflow.
5. To define which user role can perform a specific action in a specific stage, configure the stage conditions.
    
    For example, configure the filter condition to only display the Launch Survey button to the current user if they’re the organizer or coorganizer for the event.
    
    1. Go to the Stage Operation Conditions tab.
    2. To add a filter, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png).
    3. Select a Managed Event field, such as, **Current User Event Role**.
    4. Save your changes.
    5. For Operator, select **In**.
    6. For Value, enter the API name of the picklist value defined in the Event Management Participant Role’s Role field, such as Organizer.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
        
        Tip Specify the organizer and coorganizer roles in the Value field, separated by semicolon.
    7. Save your changes.
6. Customize the workflow path to add stage operations, conditions, and operation actions of your choice.
7. Save your changes.
8. Activate the workflow.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Create a Lightning Record Page for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5 "Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.")
- [Manage Life Sciences Workflows](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_manage.htm&release=264.0.0&type=5 "To streamline your business processes, create tailored Life Sciences Customer Engagement workflows.")
- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")
- [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.")