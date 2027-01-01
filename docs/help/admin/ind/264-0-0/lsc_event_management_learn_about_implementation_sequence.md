---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a88b274c1c35a94dcfc2548cbc02867d8bb2ef43334db85576bfe9a5623cf9
title: Set Up Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_learn_about_implementation_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_learn_about_implementation_sequence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba32b8e292900787923cf694a7bedc91e8a98e0fac937033f54b1c798d5ad041
description: Complete the setup tasks in the recommended sequence to configure Event Management for your organization. Some tasks are mandatory for the feature to function; others are optional depending on your event types and business requirements.
products:
  - Life Sciences
release: "264"
---
# Set Up Event Management

Complete the setup tasks in the recommended sequence to configure Event Management for your organization. Some tasks are mandatory for the feature to function; others are optional depending on your event types and business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Mandatory Setup

Complete these tasks before users can create and manage events.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d30699e64">Task</th>
          <th class="slds-cell-wrap" scope="col" id="d30699e67">What it enables</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&amp;release=264.0.0&amp;type=5" title="Prepare for smooth implementation by completing the prerequisite tasks to set up your org.">Get Your Org
              Ready for Event Management</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Activates required trigger handlers and configures picklist values needed for the
            feature to function.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&amp;release=264.0.0&amp;type=5" title="Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.">Create a Lightning Record Page for Managed Events</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Helps you create the Managed Event record page and add the relevant Lightning App
            Builder components.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&amp;release=264.0.0&amp;type=5" title="To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.">Configure Profile-Level Settings for Event Management</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Configures user-level admin console settings that control event behavior, search
            field sets, and UI options.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&amp;release=264.0.0&amp;type=5" title="Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.">Configure Org-Wide Settings for Event Management</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Sets org-wide defaults for event behavior, including sharing and workflow
            settings.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_business_hours_for_events.htm&amp;release=264.0.0&amp;type=5" title="As a prerequisite, set up business hours for your organization. You can choose to create standard business hours or custom ones that are specific to your unique requirements.">Configure Business Hours for Events</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Ensures managed events can only be scheduled within your organization’s
            configured business hours.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_setup.htm&amp;release=264.0.0&amp;type=5" title="Set up the foundations of event participation by defining managed event types and custom participant types and roles aligned to your organization’s needs. To control which roles are available for each participant type within a specific event type, map the participant type to the participant role.">Event
              Management Participant Setup</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Creates the managed event type, participant types, participant roles, and
            type-role mappings that determine who can participate in events and in what
            capacity.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Task" headers="d30699e64"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&amp;release=264.0.0&amp;type=5" title="Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.">Event Management
              Workflow</a></td>
          <td class="slds-cell-wrap" data-label="What it enables" headers="d30699e67">Configures Managed Event Status stages, role-specific operations and actions, and
            child-record permissions. Use the Life Sciences Event Workflow component. Using a
            separate native Salesforce approval process is optional.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Keep the Status values,
                  record-type workflow coverage and Concluded Event Status setting aligned. Status
                  labels are configurable; they don't independently define concluded behavior or stage
                  permissions. The workflow uses a Life Sciences component rather than standard
                  Salesforce Path. To learn more about the configuration model and supported surfaces,
                  see <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&amp;release=264.0.0&amp;type=5" title="Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.">Event Management
                    Workflow</a>.</div>
              </div>
            </div>
          </td>
        </tr>
      </tbody></table>

## Optional Setup

Complete these tasks to enable specific capabilities based on your organization’s event types and requirements.

| Task | What it enables | Required for |
| --- | --- | --- |
| [Participant Recruitment Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_recruitment_setup.htm&release=264.0.0&type=5 "Plan and prepare for the recruitment process of event participants. Find out more about how participant search works for each attendee type. Configure related lists for attendees, experts, colleagues, write-ins, and non-profiled attendees.") (Attendee, Colleague, Expert, Write-In, Non-Profiled Attendee) | Configures related lists, field sets, and search configurations for each participant type. | Any event with formal participant management |
| [Subject Assignment](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_subject_assignment.htm&release=264.0.0&type=5 "Link topics and products to managed events to drive expert eligibility checks, enforce subject compliance, and automatically generate the associated Managed Event Products records.") | Configures the subject assignment workflow, field sets, and admin console validations so users can assign topics to events. | Speaker events and events requiring compliance type tracking |
| [Compliance Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_compliance_management.htm&release=264.0.0&type=5 "Provide event organizers with quick access to organizational policies and regulatory requirements concerning an event. Configure compliance statements that provide regulatory guidance and require acknowledgment before the organizer can proceed with the event. Organizers can affirm their understanding and capture their acknowledgment from within the event workflow itself.") | Creates compliance statement definitions that are automatically added to managed events for organizer acknowledgment. | Events with regulatory compliance requirements |
| [Monetary Cap](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&release=264.0.0&type=5 "Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event."): Monetary Cap Setup | Configures activity plans, provider activity goal limits, and expense participants to enforce spending caps per participant. | Events requiring spend transparency and cap enforcement |
| [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.") | Creates expense types for estimated and actual costs and adds the Expense Management component to the event's record page. | Events requiring financial tracking and transfer-of-value reporting |
| [Integration with Email](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_email.htm&release=264.0.0&type=5 "To get started with event management email integration, complete the prerequisite tasks.") | Creates email templates and subject material templates to enable email invitations to participants. | Events using email-based participant communication |
| [Integration with Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_presentations.htm&release=264.0.0&type=5 "Let users view recommended, subject-specific presentations, and add the relevant material to present at an event.") | Creates subject material templates for presentations and configures the Presentations component on the event's record page. | Speaker events requiring presentation delivery |
| [Integration with Calendar](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_calendar.htm&release=264.0.0&type=5 "Enable users to seamlessly create, update, and track events in the context of their daily schedules, so that all customer interactions appear in one place.") | Configures calendar event metadata so users can create managed events directly from their calendar. | Organizations using the Life Sciences Commercial calendar |
| [Integration with Surveys](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_surveys.htm&release=264.0.0&type=5 "Integrate surveys into the events workflow so that users can collect structured feedback and compliance information at the right point in the event lifecycle.") | Creates survey subjects and engagement context records to associate surveys with events for direct or territory-based sharing. | Events requiring post-event feedback or compliance attestations |