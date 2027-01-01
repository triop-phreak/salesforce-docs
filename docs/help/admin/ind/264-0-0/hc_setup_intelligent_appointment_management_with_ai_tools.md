---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b5224cb9df7f518256a0befaf333e47e62aba1af5dff2b552be31b4dcb4953e
title: Set Up Intelligent Appointment Management with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_intelligent_appointment_management_with_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9419b426ed703bebe6ee2c54b14d86f13bbd4ee18e0a274427b44ac48d872b86
description: Configure Intelligent Appointment Management in Health Cloud through a conversation with an AI coding assistant. The assistant runs a read-only preflight, enables scheduling, prepares visit types and availability, and verifies that a bookable slot comes back.
products:
  - Health
release: "264"
---
# Set Up Intelligent Appointment Management with AI Tools

Configure Intelligent Appointment Management in Health Cloud through a conversation with an AI coding assistant. The assistant runs a read-only preflight, enables scheduling, prepares visit types and availability, and verifies that a bookable slot comes back.

Configure Intelligent Appointment Management in Health Cloud by using a conversational setup assistant. The assistant checks prerequisites, enables the scheduling features, creates the clinical and availability records a booking needs, and verifies that a real slot is returned. You can then deploy the appointment console and, when you ask for it, a patient self-scheduling site. Optional stages add waitlist, concurrent scheduling, and recurring appointments.

Intelligent Appointment Management gives call-center agents and care coordinators one place to find a provider and book, reschedule, and manage a patient appointment. The core setup produces a visit type, a provider, operating hours, and a service territory that return a bookable slot. An external electronic health record or scheduling system is optional and needs a named credential. Native booking in the org doesn't.

For the setup steps, see [Configure Intelligent Appointment Management with AI Tools](https://help.salesforce.com/s/articleView?id=ind.hc_configure_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5 "Use an AI coding assistant to enable Intelligent Appointment Management, prepare a visit type and availability, and confirm that a bookable slot is returned. Add the appointment console, and optionally a self-scheduling site, waitlist, or concurrent scheduling.").

## Scenario

Jordan is a Health Cloud admin at Northgate Health, a fictional multi-specialty clinic group. Care coordinators book visits in person, by phone, or by video, and the scheduling records they need are spread across disconnected tools. Jordan asks an AI coding assistant to set up Intelligent Appointment Management, starting with a read-only preflight. The assistant confirms permissions, enables scheduling, creates a visit type, a provider, operating hours, and a service territory, and checks that a bookable slot is returned. Jordan can then deploy the appointment console and leave waitlist, concurrent scheduling, and recurring appointments for a later prompt. Coordinators book the test visit from the console, and the remaining manual steps are listed in the assistant's summary.

## Requirements

**Core Products and Features**

The core Intelligent Appointment Management configuration requires:

- Health Cloud
- Health Cloud Basic Setup
- Person Accounts
- Provider Search
- Data Pipelines
- Salesforce Scheduler, provisioned with Health Cloud and Intelligent Appointment Management
- A connected Headless 360 MCP server
- Salesforce CLI, for the metadata deploys in this workflow

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

Complete Health Cloud Basic Setup before configuring Intelligent Appointment Management. Person Accounts must be enabled, and enabling Person Accounts can't be undone. The Headless 360 MCP server requires API version 67.0 or later. Pin each metadata deploy to the org's own API version. The minimum version is 64.

Assign the Data Pipelines Base User permission set before you enable Data Pipelines. Data Pipelines is available for an extra cost. Confirm that the org has a Data Pipelines license before you enable it. This workflow turns on Data Pipelines and uses the sync-job toggle. Run the sync again after you add records.

Assign the Salesforce Scheduler permission set license to the provider user before you assign the Lightning Scheduler permission set. If that order is reversed, a slot request can succeed and still return no slots. Whether the Scheduler license can also be purchased separately isn't documented here.

**Optional Products and Features**

A named credential is required only when booking uses an external electronic health record or scheduling system. The scheduling policy for native booking is the Appointment Scheduling Policy, not a named credential.

Multi-step scheduling needs the Multi-Step Scheduling permission set license. Work procedure and work procedure step records are part of clinical configuration. Group overbooking stays out of this workflow until Group Scheduling is turned on.

Patient self-scheduling needs an Experience Cloud site that uses an Aura template. The appointment console component is an Aura component. On a Lightning Web Runtime site the deploy can succeed and the publish can still fail. My Domain must already be deployed for that site. Registering My Domain isn't part of this workflow.

Waitlist steps in this workflow are flow-based. OmniStudio is needed only for the recurring-appointments splash screen. A native appointment guidance flow doesn't use OmniStudio. [Enable Patients to Schedule Their Own Appointments](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_self_service.htm&release=264.0.0&type=5 "Many patients and plan members prefer the control and convenience of booking their appointments online rather than working through a call center. Set up an Experience Cloud site to enable patients or their caregivers to find time slots and book appointments with providers on their own, using a configurable Omnistudio flow.") describes an OmniScript-based flow, and that path does require OmniStudio.

**Permissions and Licenses**

The admin who runs setup must already have these permissions. The workflow checks them and doesn't grant them.

- Customize Application
- View Setup
- Manage Health Cloud
- Modify All Data

A System Administrator profile, or a custom permission set, covers Manage Health Cloud. Confirm the other three permissions on the user who runs setup.

The workflow can assign these. They aren't preconditions:

- Health Cloud Appointment Management permission set
- Salesforce Scheduler permission set license, and then the Lightning Scheduler permission set, on the provider user
- Data Pipelines Base User permission set

Don't assign the Health Cloud appointment self-service permission set to the admin. That permission set belongs on the Experience Cloud users who schedule their own appointments.

**Editions**

Available in: Lightning Experience.

Available in: Enterprise and Unlimited Editions with Health Cloud.

**Setup Scope**

The workflow has eight stages: a read-only preflight, enablement, clinical configuration, availability, slot verification and booking, booking surfaces, optional extras, and a closing summary. Multi-step scheduling, asset types, appointment reasons, and engagement channels are part of clinical configuration. An unqualified request to set up Intelligent Appointment Management runs every stage. Name the stages you want in the prompt.

Enabling Person Accounts and enabling Digital Experiences can't be undone. Updating an existing appointment through the API returns a 417 error. Cancel the appointment and book it again. Creating an appointment with the same shape succeeds.

**Suggested Technology and Experience**

Use an MCP-capable assistant to inspect the org, propose a configuration plan, perform supported setup actions, and verify that a slot is returned. This walkthrough demonstrates Claude. The Headless 360 server doesn't require a particular assistant.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e217">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e224">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e231">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e238">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Claude</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Guides the admin through Intelligent Appointment Management setup
              and performs supported configuration actions. Claude Code inherits
              the Claude connection.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Available from Anthropic (Claude.ai, Claude Desktop, Claude
              Code). Other MCP clients documented by Salesforce include Cursor,
              ChatGPT, Postman, and Agentforce Vibes.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">One MCP-capable assistant. Claude is the assistant this
              walkthrough demonstrates.</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Deploys the metadata this workflow uses, including scheduling
              settings.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Health Cloud</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Provides Person Accounts, Provider Search, and Intelligent
              Appointment Management.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Available in Enterprise and Unlimited Editions</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Data Pipelines</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Provides the sync the workflow turns on after records are
              added.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Available for an extra cost</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Salesforce Scheduler</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Returns slots and books the appointment.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Provisioned with Health Cloud and Intelligent Appointment
              Management</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e217 ">Experience Cloud</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e224 ">Hosts the patient self-scheduling site.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e231 ">Requires an Aura site template and a deployed My Domain</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e238 ">Optional</td>

          </tr>
        </tbody>
      </table>

No plugin, local skills package, assistant version, or model is required. The server provides the recipes. This workflow is intended for a Health Cloud admin who understands scheduling data and can approve irreversible org changes. Self-scheduling sites and production deployment require advanced Salesforce configuration experience.

## What the Setup Recipes Enable

During setup, the agent configures Intelligent Appointment Management in this order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e369">
              <p style="margin-bottom:0;"><strong>Stage</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138160e376">
              <p style="margin-bottom:0;"><strong>What the stage does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Preflight</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Reads the org and stops before any change. Confirms Health Cloud,
              the admin permissions, and which irreversible settings are already
              on.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Enable</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Turns on Intelligent Appointment Management and Data Pipelines,
              and assigns the Scheduler license before the Lightning Scheduler
              permission set.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Clinical configuration</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Creates visit types, providers, facilities, appointment reasons,
              and engagement channels. Multi-step procedures and asset types are
              included here when you ask for them.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Availability</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Creates operating hours, time slots, a service territory, service
              resources, territory membership, and published shifts.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Verify slots and book</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Requests a slot and books a test appointment. An update of that
              appointment isn't part of the verified path.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Booking surfaces</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Deploys the appointment console. Adds the self-scheduling site
              only when you ask for it.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Optional extras</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Adds waitlist, concurrent scheduling, and recurring appointments
              to an existing setup.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e369 ">Summary</td>

            <td data-label="What the stage does" class="slds-cell-wrap" style="vertical-align:top;" headers="d138160e376 ">Returns what was configured and the manual steps that
              remain.</td>

          </tr>
        </tbody>
      </table>

## Set Up the Tools

**Install an MCP client**

This walkthrough uses Claude Code. Follow the instructions in Install Claude Code.

Verify the installation:

```
claude --version
```

**Install Salesforce CLI**

This workflow uses Salesforce CLI for metadata deploys. Follow the Salesforce CLI installation instructions. If it's already installed, update it:

```
sf update
```

**Connect to the Headless 360 MCP server**

The server is off by default. For the connection steps, see the Headless 360 MCP server guide. The connection has these requirements.

- Create an External Client App with the mcp\_api scope and the refresh\_token scope. Use JWT-based access tokens for named users. The app can take up to 30 minutes to become available.
- In Setup, under MCP Servers, activate headless-360. Activation can take up to 2 minutes.
- Production endpoint: `api.salesforce.com/platform/mcp/v1/platform/headless-360`. Sandboxes use the sandbox path on that host.
- The server tools are Discover, Describe, Dispatch for read and write, and Dispatch read-only, which can only make GET requests. Every action runs as the signed-in user, so that user's permissions apply.

Configure the client to require approval before a tool changes org configuration or alters or deletes data.

## Agentic Tips

- Recommended prompt: “Set up Intelligent Appointment Management on my Health Cloud org, starting with a read-only preflight.”
- Phrases the recipe recognizes: “Set up Intelligent Appointment Management.” “Enable IAM on my org.” “Configure patient appointment scheduling for Health Cloud.” “Turn on Health Cloud appointment booking.” An unqualified “set up IAM” runs every stage. Name what to include.
- Enablement prompt: “Enable IAM and walk me through each stage, asking before any irreversible step.”
- Slot prompt: “Configure visit types, providers, operating hours, and a service territory so a real bookable slot comes back.”
- Console prompt: “Deploy the appointment console, then give me the capability summary with the remaining manual steps.”
- Optional extras prompt: “Add waitlist and concurrent scheduling to my existing IAM setup.”
- Interaction pattern: Ask for the read-only preflight first. Review the findings and approve irreversible steps, including Person Accounts and Digital Experiences, before the assistant continues.
- Approvals: Configure the client to require approval before tools that change org configuration or alter or delete data. The read-only Dispatch tool can only make GET requests.
- Context to provide: Visit types and durations, facility addresses with latitude and longitude, provider operating hours and time zone, and whether you want the console only or also a self-scheduling site. For a site, provide a unique site name and URL path prefix.
- Context format: developer.salesforce.com publishes an llms.txt index and a Markdown version of each page. A PDF of these topics isn't available from that site.
- Model: No model requirement is documented.
- Credentials: Never include passwords, security tokens, or other credentials in a prompt.
- Resume behavior: If you skip a stage, ask the assistant to inspect the org before resuming so that it doesn't duplicate completed configuration.

## Design Considerations

- Start with a read-only preflight. Enabling Person Accounts and enabling Digital Experiences can't be undone.
- Assign the Data Pipelines Base User permission set before you enable Data Pipelines. Data Pipelines is available for an extra cost.
- Assign the Salesforce Scheduler permission set license before the Lightning Scheduler permission set. The reverse order can return a successful response with no slots.
- Pin metadata deploys to the org's API version. The minimum is 64.
- Create a named credential only for an external scheduling system. Native booking uses the Appointment Scheduling Policy.
- A facility account needs a shipping address with latitude and longitude. Practitioner records map to a contact.
- Set work type duration type to Minutes. Otherwise it defaults to Hours.
- Create one time slot for each working weekday. A missing weekday is a common reason a slot request returns nothing.
- Set appointment reason visibility to PATIENT\_SELF\_SCHEDULING. The org's appointment reason picklist ships with None. Additional reason codes are a manual picklist change.
- Run the data sync again after you add records.
- The self-scheduling site must use an Aura template. Don't assign the self-service permission set to the admin.
- Appointment updates through the API return a 417 error. Cancel the appointment and book it again.
- Group overbooking isn't part of this workflow until Group Scheduling is turned on. Concurrent scheduling on a shift is in scope.
- Shift work topic maximum appointments must be from 1 to 99, with one row for each shift and work type.

## Values the Recipe Sets

These are the values each stage sets. The recipe doesn't mark them as required on the object. Set the values the stage description calls for. This workflow creates an asset type. It doesn't create the asset record.

 
| Record | Values the stage sets |
| --- | --- |
| Work Type | Name, estimated duration, duration type of Minutes, and a default appointment type. The appointment mode is carried on that default appointment type. |
| Operating Hours | Name and time zone. |
| Time Slot | Operating hours, day of week, type, start time, and end time. One slot for each working weekday. |
| Service Territory | Name, operating hours, and active. |
| Service Resource | Name, a related user, service crew, or asset, and active. |
| Service Territory Member | Service territory, service resource, and effective start date. |
| Facility account | Name and a shipping address with latitude and longitude. |
| Healthcare Provider | Created with the provider API. Set the type, a contact or an account but not both, provider details, NPIs, and specialties. |
| Healthcare Practitioner Facility | Name, account, practitioner contact, healthcare provider, and operating hours. Service territory member is optional. |
| Work Procedure and Work Procedure Step | Name on the procedure. A step needs the parent procedure and a sequence number. The step name is read-only. Requires the Multi-Step Scheduling permission set license. |
| Shift | Service resource, service territory, a start and end in the future, and status Published. |
| Shift Work Topic | Shift, work type, maximum appointments from 1 to 99, and all topics supported set to false. One row for each shift and work type. |
| Appointment Reason | Name, reason code, default work type, and visibility PATIENT\_SELF\_SCHEDULING. |
| Engagement Channel Type | Name, usage type Salesforce Scheduler, and active. |
| Service Territory Work Type | Service territory and work type. |
| Asset Type | Name |

- **[Configure Intelligent Appointment Management with AI Tools](https://help.salesforce.com/s/articleView?id=ind.hc_configure_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5)**  
    Use an AI coding assistant to enable Intelligent Appointment Management, prepare a visit type and availability, and confirm that a bookable slot is returned. Add the appointment console, and optionally a self-scheduling site, waitlist, or concurrent scheduling.