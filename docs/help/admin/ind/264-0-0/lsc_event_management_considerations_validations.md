---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7bc92fddff44d0fcc474302fc13ecebe9b21f3343d728c7f858142a6471c1ea
title: Event Management Considerations and Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_considerations_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac5391217dca0ef9c5071201624e3b8bad52f2fb9028283c698a844a4b94b84
description: Review the key considerations and validations that the system enforces across the different areas of event management.
products:
  - Life Sciences
release: "264"
---
# Event Management Considerations and Validations

Review the key considerations and validations that the system enforces across the different areas of event management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

**Event Workflow Scope**

The Life Sciences event workflow doesn't provide configurable per-stage Guidance for Success or a key-field area. Use customer-authored checklist scripts for action-related guidance and the Managed Event record page for field display. Event readiness checks must be authored for your process; this doesn't change the built-in integrity and compliance validations described above.

A separate Salesforce Approval Process or Flow Approval isn't a prerequisite for the LSC workflow. Native Salesforce approval can be configured as an optional integration.

The standard Salesforce mobile app doesn't support this workflow. Experience Cloud can exchange event data through a custom integration, but can't directly host the workflow component. Direct field updates don't automatically run workflow action checklist or validation scripts. Enforce required transition and readiness rules explicitly on the integration write path, alongside applicable Salesforce access and server validations.

For more information, see [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").

**Event Management in the Life Sciences Cloud Mobile App**

The Approval Work Items and Orchestration Work Guide Lightning components aren't supported in the Life Sciences Cloud mobile app. If you add these components to the Managed Event record page, the mobile app doesn't show them, and no error appears. Users can submit a managed event for approval from the mobile app by using the workflow action that moves the event to your approval stage, such as Pending Approval. If your org uses a native Salesforce approval, such as a Flow Approval Process or Flow Orchestration, approvers must approve or reject the request from the desktop.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d114763e87">Feature</th>
        <th class="slds-cell-wrap" scope="col" id="d114763e90">Validations</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Event Participants</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>A participant with the same type and role can’t be added twice to the same
              event.</li>

            <li>The current user must be added as a colleague-type participant before they can add
              other participants.</li>

            <li>The Event Management Participant Type Role Mapping record must be active for
              participants to be added.</li>

            <li>When an attendee or non-profiled attendee is added, the Invited By field is
              auto-populated with the ID of the colleague sending the invite.</li>

            <li>The Invitation Sent Date and Time is automatically populated when the Invitation
              Sent checkbox is selected.</li>

            <li>You can’t delete a participant who has an organizer role.</li>

            <li>Expert creation fails if the account doesn't have any Healthcare Provider records
              set as primary providers.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Participant Recruitment</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>When a managed event is created, the system automatically adds the creator as the
              organizer.</li>

            <li>If the user (event creator) adds another user as the primary owner, the creator
              becomes the coordinator and the other user becomes the organizer.</li>

            <li>If the user (event creator) adds their manager as the primary owner, the creator
              becomes the coordinator and the manager becomes the approver.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Attendee Quota</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>Only colleagues with the contributor role have an invitation quota. When the Default
              Invitation Quota field is filled in, the system automatically applies it to all
              contributor-type colleagues.</li>

            <li>On the web: if a colleague exceeds their invitation quota, the action is blocked
              with an error.</li>

            <li>On mobile: if a colleague exceeds their quota while offline, the attendee is added,
              but a Managed Event Participant Discrepancy record is created with the reason
              “Quota Exceeded.”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Participant Sharing Rules</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>A colleague with an organizer role is required for sharing records to be
              created.</li>

            <li>Managed Event Share and Managed Event Territory records are created only when an
              invitation has been sent and the participant’s response is
              “Accepted.”</li>

            <li>Coordinators and host organizers do not require an accepted invitation for sharing
              to be triggered.</li>

            <li>No sharing records are created for attendee, expert, or contributor roles.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Subject Assignment</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>The same subject can’t be assigned to the same event twice.</li>

            <li>If an Expert participant has already been added to an event, subjects with a
              compliance type of Speaker Bureau won’t appear in search results. Remove the
              expert to see all subjects.</li>

            <li>If a subject is associated with a restricted product and the associated participant
              has already been added, the system throws an error (or a warning if the event start
              date has passed).</li>

            <li>Changing the event’s start date is blocked (or warned) if an existing
              participant has already attended an event on the same subject within the new proposed
              timeframe.</li>

            <li>If a workflow path is configured, subject assignment follows the workflow stage
              operations.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Compliance Management</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>Only the organizer and coorganizer of an event can respond to compliance
              statements.</li>

            <li>The Compliance Agreement Status remains “Agreement Required” until all
              mandatory statements are accepted, after which it changes to
              “Agreed.”</li>

            <li>Only Compliance Statement Definition records with a statement type of Compliance
              Note or Compliance Agreement, a module type of Managed Event, and statement text
              filled in are displayed in the component.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Event Logistics</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>A managed event can have only one location — either a Venue or an HCO, but
              not both.</li>

            <li>When adding a location, the address selected must correspond to the resource type
              chosen (for example, an HCO location must use the HCO’s address; a Venue
              location must use the Venue’s address).</li>

            <li>The first time a Venue or HCO resource is confirmed, the location is automatically
              stamped onto the Managed Event record.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Monetary Caps</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>If the alert type is Error: adding a participant whose total expenses have reached
              or exceeded the monetary limit is prevented with an error.</li>

            <li>If the alert type is Warning: the participant can be added, but a Managed Event
              Participant Discrepancy record is created as a warning.</li>

            <li>On mobile (offline): cap limits are not enforced at the time of the action;
              violations are flagged via a discrepancy record when the device syncs.</li>

            <li>Only expenses with the Included in Cap checkbox selected count toward monetary cap
              calculations.</li>

            <li>Concluded status is determined by the Concluded Event Status configuration in the
              org-level Event Management settings. Every configured concluded value uses actual
              expenses for the cap total. Other statuses use the greater of actual expenses and
              estimated plus committed expenses. Labels such as Closed don't independently determine
              the calculation.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Expense Management</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>All estimated expenses for the same expense type on the same event must be unique.
              For example, two “Food” estimates on the same event are not
              supported.</li>

            <li>If partial allocation is not enabled, the total allocated amount must exactly equal
              the actual expense amount.</li>

            <li>If partial allocation is enabled, underallocation is allowed, but overallocation
              (allocating more than the actual expense amount) is not.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Integration with Email</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>The user sending the email must be assigned to the same active territory as the
              managed event.</li>

            <li>The managed event must have participants added before emails can be sent.</li>

            <li>Each email template version must include an HTML file (for the email body) and a JPG
              thumbnail.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Integration with Presentations</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">Presentations are filtered by the subject assigned to the event and the current
          user’s territory.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Integration with Calendar</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">Managed events created from the calendar must fall within the organization’s
          configured business hours.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Integration with Surveys</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>The managed event must be in the workflow stage configured for survey launch for the
              survey to appear.</li>

            <li>Only the organizer or coorganizer of the event can view and launch the survey.</li>

            <li>For territory-based survey sharing, the territory switcher must match the territory
              associated with the survey subject.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d114763e87">Event Workflow</td>
        <td class="slds-cell-wrap" data-label="Validations" headers="d114763e90">
          <ul>
            <li>The Managed Event Default Operation must remain in the workflow for each stage.
              Removing the operation causes an error.</li>

            <li>The workflow path is driven by the Managed Event’s Status field. The picklist
              values for this field must be created for the workflow to function.</li>

            <li>Available actions depend on the matching workflow operation, its conditions and
              priority, and the user's Salesforce access. For example, a configured workflow can
              expose planning actions to organizers in Draft stage and review actions to approvers
              in Pending Approval stage. These are example policies, not fixed permissions attached
              to the status labels.</li>

            <li>Native Salesforce approvals, such as a Flow Approval Process or Flow Orchestration,
              can be approved or rejected only on the web. Users can submit a managed event for
              approval from the Life Sciences Cloud mobile app, but the Approval Work Items and
              Orchestration Work Guide components aren't available on mobile.</li>

            <li>If a workflow path is configured, subject assignment is subject to the workflow
              stage operations defined in the path.</li>

          </ul>

        </td>
      </tr>
    </tbody></table>