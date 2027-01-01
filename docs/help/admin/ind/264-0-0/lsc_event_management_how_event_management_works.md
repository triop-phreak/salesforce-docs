---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c06853d7c8785d1c23fa622ccfb4347396a2ffa1bbd08b68cba2e6d27866dd0b
title: How Event Management Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_how_event_management_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_how_event_management_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc41af052411d34c4416217f10a51c32eea0a0f3e4c7ec86b437684c2e6ccc30
description: Event Management enables admins to coordinate multiple participant types, enforce compliance, and track financial spend — all within a configurable workflow framework. Find out more about how each component works.
products:
  - Life Sciences
release: "264"
---
# How Event Management Works

Event Management enables admins to coordinate multiple participant types, enforce compliance, and track financial spend — all within a configurable workflow framework. Find out more about how each component works.

## Overview

Event Management provides structured workflows to orchestrate the various stages in an event's lifecycle, from drafting to execution and conclusion. Each stage surfaces only the actions relevant to the user’s role — organizers plan and build the event, approvers review and sign off, and organizers execute on the ground. Supporting this workflow is a robust participant model that lets you add colleagues, attendees, experts, and write-in participants, each with their own configurable types, roles, and compliance checks. Experts are validated against their training records and subject eligibility before being added, and all participants are checked against compliance rules to ensure they’re eligible to attend.

Event Management also handles the logistical and financial dimensions of running an event. Admins can define event resources — venues, healthcare organizations, catering, audio-visual equipment — and rank alternatives in order of preference. Expenses are tracked in two stages: estimated costs captured during planning, and actual costs recorded after execution, with flexible allocation options to distribute spend across participants. Monetary caps enforce account-level spending limits automatically, flagging or blocking additions that exceed the defined thresholds.

Finally, Event Management integrates seamlessly with the tools your teams already use. Organizers can send personalized email invitations directly from the event record using subject-specific templates, launch curated presentations filtered by topic and territory, create events from their calendar within configured business hours, and deploy surveys to capture post-event feedback — all without leaving the platform. Together, these capabilities give life sciences organizations the structure and flexibility they need to run compliant, well-documented field events at scale.

In Life Sciences Cloud, Event Management combines multiple subcomponents and functionalities to provide a unified solution for managing field events. Before you delve into the details of each component, go through the checklist of setup tasks for a quicker implementation.

## Event Lifecycle

The Managed Event's Status field represents the event's current stage. Admins configure its values and the workflow operations and actions for each stage. Event types can use different workflows and record types; there isn't a fixed lifecycle that every event must follow.

For example, a configured process can use Draft → Pending Approval → Approved → Completed, with Canceled as an alternative outcome. In this example, planning occurs in the Draft stage, review occurs in the Pending Approval stage, and preparation and execution occur in the Approved stage. These are example process choices, not mandatory product semantics or a statement of the default configuration.

Event Management classifies an event as concluded when its status is included in the Concluded Event Status values configured in the Admin Console. All other values mean not concluded. The classification affects monetary cap calculations. It doesn't, by itself, define who can edit an event or which transitions are available.

For more information see, [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.") and [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.").

## Core Objects and Relationships

The Managed Event record is the central object in Event Management. All other objects are directly or indirectly related to it.

- **Managed Event Participant:** Represents any person associated with the event, including colleagues, attendees, experts, write-ins, and non-profiled attendees. Each participant record links a participant type and role to the event.
- **Subject Assignment:** Links a Subject record (representing a topic or product) to the managed event. Subjects drive expert eligibility checks and presentation filtering.
- **Managed Event Resource and Managed Event Resource Preference:** Tracks venues, catering, audiovisual, and other logistics providers. Confirming a resource or resource preference automatically stamps the event location on the event record.
- **Expense:** Tracks estimated and actual financial costs associated with the event. Actual expenses are allocated to participants for transfer-of-value reporting.
- **Compliance Statement:** Regulatory acknowledgments that are automatically added to the event when it is created. The organizer or coorganizer must accept all mandatory statements.
- **Provider Activity Goal Measure:** Stores monetary cap data as JSON in the AdditionalInformation field. Tracks cumulative spend against account-level limits across events.

## Participant Model

Event Management uses a flexible participant model comprising a standard participant category (type), a custom label for that category (participant type record), and a role that determines the participant’s permissions within the event (participant role record). A Participant Type Role Mapping record connects a type, a role, and a managed event type into a valid combination.

- **Colleague:** An internal user such as a sales representative. You can reference a colleague via User Additional Info records. Colleagues can hold roles such as organizer, coorganizer, coordinator, or contributor. The current user must be added as a colleague before adding any other participants.
- **Attendee:** A healthcare professional (HCP) or healthcare organization (HCO) account formally invited to the event. Sales reps search for attendees in the New Attendees window, which supports territory-aligned search, field set filters, and HCP-HCO affiliation lookup.
- **Expert:** A speaker or key opinion leader who is contracted by the company and trained on the event’s subject. Expert eligibility checks verify training records and compliance history before an expert can be added.
- **Write-In Attendee:** An ad hoc participant who wasn't invited to the event. Write-ins are automatically reconciled with existing account records or converted to non-profiled attendees based on reconciliation status.
- **Non-Profiled Attendee:** A participant who does not have an account in Salesforce, and is created from a Party Profile record after the write-in reconciliation.

## Workflow Orchestration

Life Sciences workflows let admins configure the operations, conditions, and actions for each managed event status. For example, one operation can expose planning actions to organizers, and another can expose review actions to approvers. These permissions and actions depend on the configuration and the user's Salesforce access.

Child stage operations control create, edit, and delete access to related objects. Configure them for the specific child object and its relationship to the event. A separate workflow on a child object can also affect its permissions.

The supplied workflow can be customized or cloned. Retain its default operations when customizing it, and assign role-specific actions to the appropriate role-specific operations.

A separate Salesforce approval process or flow approval isn't required. Customers can configure one as an optional integration. Workflow checklists and readiness validation are customer-authored; they aren't automatically supplied for each event stage.

For more information see, [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").

## Compliance Framework

Compliance is enforced at multiple layers throughout the event lifecycle.

- **Compliance Statements:** Automatically added to the event on creation. All mandatory statements must be accepted by the organizer or coorganizer before the event can proceed.
- **Subject Compliance:** When a subject with the compliance type Speaker Bureau is assigned, the system activates expert eligibility checks. If a subject is associated with a restricted product, the system blocks or warns when an expert linked to that product is added.
- **Monetary Cap Enforcement:** Tracks cumulative estimated, committed, and actual expenses against account-level spending limits. Cap violations trigger either a block (preventing participant addition) or a warn (creating a Managed Event Participant Discrepancy record) depending on admin configuration.
- **Attendee Quota:** Limits the number of participants a contributor-type colleague can invite. Quota violations on mobile create a discrepancy record when the device syncs.
- **Transfer of Value Reporting:** Meal preferences and expense allocations are recorded against participant records to support regulatory reporting.

## Financial Tracking

Event Management supports a two-stage expense model. Estimated expenses are entered during planning to project costs by category. After the event concludes, actual expenses are recorded and allocated to individual participants, either evenly or through partial (uneven) allocation. The monetary cap framework uses activity plans of type Event Management Limit to enforce spending limits across multiple events for the same provider. Cap data is stored in the Provider Activity Goal Measure object's Additional Information field, and includes expense details, currency conversion rates, and audit trail information.

#### See Also

- [Event Management Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant.htm&release=264.0.0&type=5 "Set up the complete participant framework for managed events by configuring event types, participant types, roles, and type-role mappings. Enable recruitment and management of attendees, colleagues, experts, write-ins, and non-profiled attendees, with dedicated search configurations, related lists, and compliance validations. Control event scale through attendee invitation quotas and manage record access through territory-based and user-level sharing rules.")
- [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.")
- [Compliance Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_compliance_management.htm&release=264.0.0&type=5 "Provide event organizers with quick access to organizational policies and regulatory requirements concerning an event. Configure compliance statements that provide regulatory guidance and require acknowledgment before the organizer can proceed with the event. Organizers can affirm their understanding and capture their acknowledgment from within the event workflow itself.")
- [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.")