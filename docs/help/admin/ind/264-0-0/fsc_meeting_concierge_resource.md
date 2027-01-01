---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a87051fcd9c642d38f09ba7d4c2b61f1c844a5a6a9cb46a04cb5c6e965edb45
title: Meeting Concierge Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_meeting_concierge_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 229e547ff97c0c93492dc6ebaee6e334393f05f3eca9627e8ba0ced2b61fa6b0
description: Find the prompt templates, action plan templates, flows, and Lightning components included with Meeting Concierge. Use this reference when configuring a playbook from scratch or customizing an existing one.
products:
  - Financial Services
release: "264"
---
# Meeting Concierge Resources

Find the prompt templates, action plan templates, flows, and Lightning components included with Meeting Concierge. Use this reference when configuring a playbook from scratch or customizing an existing one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If your org uses the Financial Services Cloud managed package, the available resources differ. See the Managed Package sections below.

## Prompt Templates

Use these prompt templates when configuring playbook cards.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d137163e71">Card</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e74">Prompt Template Name</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e77">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Client Summary</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Annual Review Client Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77"> Creates a comprehensive summary brief for annual client reviews, including portfolio
          performance, key strategic decisions, and relationship history.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Client Summary</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Prospect Client Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a comprehensive summary of prospect client meetings, including meeting details,
          key discussion points, and next steps.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Preparation Brief</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Annual Review Preparation Brief</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a preparation brief for annual client reviews, including financial data, prior
          interactions, and open items.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Preparation Brief</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Prospect Preparation Brief</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a preparation brief for prospect client meetings, including the client summary
          and other client data.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Discussion Guide</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Annual Review Discussion Guide</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a discussion guide for annual client meetings, including structured talking
          points and agenda items based on client context.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Discussion Guide</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Prospect Discussion Guide</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a discussion guide for prospect client meetings, including structured talking
          points and agenda items based on prospect context.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Follow-Up Summary</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Annual Review Post Meeting Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a post-meeting summary for annual client reviews, including decision points,
          action items, and next steps from advisor inputs.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Meeting Follow-Up Summary</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Prospect Post Meeting Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a post-meeting summary for prospect client meetings, including decision points,
          action items, and next steps from advisor inputs.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Documents</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Document Summary Prompt</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Clients can upload and manage documents relevant to the meeting, and generate a summary
          of uploaded meeting documents. </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Annual Review Client Email</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a draft email communication for annual client reviews, including meeting recaps
          and next steps for existing clients.<p>To send to the client, copy the generated text and
            paste it into your preferred email client or communication tool.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e71">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Prompt Template Name" headers="d137163e74">Create Prospect Client Email</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e77">Creates a draft follow-up email for prospect client communications, including meeting
          recaps and next steps.<p>To send to the client, copy the generated text and paste it into
            your preferred email client or communication tool.</p>
        </td>
      </tr>
    </tbody></table>

## Prompt Templates (Managed Package)

The managed package includes these prompt templates for the Annual Review playbook.

| Card | Prompt Template Name | Description |
| --- | --- | --- |
| Client Summary | Create Annual Review Client Summary FSC Package | Creates a comprehensive summary brief for annual client reviews, including portfolio performance, key strategic decisions, and relationship history. |
| Meeting Preparation Brief | Create Annual Review Preparation Brief FSC Package | Creates a preparation brief for annual client reviews, including financial data, prior interactions, and open items. |

## Action Plan Templates

Use these action plan templates when configuring the Meeting Preparation Tasks and Meeting Follow-Up Tasks cards.

| Card | Action Plan Template Name | Description |
| --- | --- | --- |
| Meeting Preparation Tasks | Annual Review Pre-Meeting Template | Confirm meetings with clients, review and resolve open cases before a meeting, gather and upload supporting documents, and send client meeting reminders. |
| Meeting Preparation Tasks | Prospect Pre-Meeting Template | Confirm meetings, research prospects, upload documents, and send prospect meeting reminders. |
| Meeting Follow-Up Tasks | Annual Review Post Meeting Template | Upload meeting notes, send client summary email, and confirm that action items are assigned. |
| Meeting Follow-Up Tasks | Prospect Post Meeting Template | Upload meeting notes, send prospect follow-up emails, update leads, create action item tasks, and send thank you notes. |

## Action Plan Templates (Managed Package)

The managed package does not include action plan templates. To deploy and associate action plan templates, see [Set Up Meeting Concierge (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_setup.htm&release=264.0.0&type=5 "If your org uses the Financial Services Cloud managed package version 67.0 or later, complete these steps to set up Meeting Concierge.").

## Agentforce Actions Card Flows

These flows work with the Agentforce Actions card. You can also use them as starting points for custom flows. Custom flows must be screen flows and accept a MeetingPlaybookStageId input variable of type String.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d137163e361">Card</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e364">Flow Name</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e367">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e361">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e364">Meeting Concierge: Open Lead Record</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e367">
          <p>Opens the account record related to the meeting playbook.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e361">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e364">Meeting Concierge: Annual Review Create Person Life Event From Meeting
          Notes</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e367">
          <p>Creates a person life event record by using details from meeting notes for annual
            review.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e361">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e364">Meeting Concierge: Annual Review Create and Update Financial Goals</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e367">
          <p>Updates existing financial goals related to a meeting playbook and creates new goals
            based on suggestions extracted from the meeting notes for annual review.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e361">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e364">Meeting Concierge: Prospect Create Tasks from Meeting Notes</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e367">
          <p>Creates task suggestions from meeting notes for prospecting client meetings. Select
            Create or Update Tasks from the Agentforce Actions panel, review AI-suggested new tasks
            and updates to existing tasks, edit fields as needed, select the tasks to keep, and
            click Save Selected.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Card" headers="d137163e361">Agentforce Actions</td>
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e364">Meeting Concierge: Annual Review Create Tasks from Meeting Notes</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e367">
          <p>Creates task suggestions from meeting notes for annual review. Then the user selects
            task suggestions to create task records.</p>
        </td>
      </tr>
    </tbody></table>

## Flows

These flows work with the Meeting Concierge components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d137163e462">Flow Name</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e465">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Annual Review Client Details</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the details from post-meeting notes and client overview records, and sends those
            details to the associated prompt template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Annual Review Meeting Playbook Stage Discussion
          Guide</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the annual review details of a meeting playbook stage record and the related
            client summary and preparation brief records, and then sends those details to the
            associated prompt template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Annual Review Client Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the annual review details of all household members of the household, their
            financial accounts, goals, past interactions, life events, and cases and sends those
            details to the associated prompt template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Annual Review Post-Meeting Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the annual review details of a meeting playbook stage record and its related stage
            text and content document records and sends those details to the associated prompt
            template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Annual Review Summaries</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the annual review summaries for a prospect from various sources, including the
            client summary, LinkedIn profile, news or press articles, and referral notes.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Prospect Client Details</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the details of the post-meeting notes and client overview records and sends those
            details to the related prompt template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Prospect Client Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the details of a potential new client or lead record, including name, job, and
            contact information, and sends those details to the associated prompt template as prompt
            instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Prospect Details</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the prospect details of a meeting playbook stage record, the related client
            summary, and the preparation brief, and sends the details to the associated prompt
            template as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Generate Prospect Post-Meeting Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Generates a summary of post-meeting notes from meeting playbook details, stages, and
            advisor inputs for a prospect, and sends the summary to the associated prompt template
            as prompt instructions.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Flow Name" headers="d137163e462">Meeting Concierge: Get Prospect Brief Summary</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e465">
          <p>Gets the details of a prospect client summary and related document summaries, including
            LinkedIn profiles, news articles, and referral notes. The flow sends those details to
            the associated prompt template as prompt instructions.</p>
        </td>
      </tr>
    </tbody></table>

## Flows (Managed Package)

The managed package includes these flows.

| Type | Flow Name | Description |
| --- | --- | --- |
| Client Summary | Meeting Concierge: Client Summary FSC Package | Retrieves client data for the Client Summary prompt template. |
| Prep Brief | Meeting Concierge: Prep Brief Summary FSC Package | Retrieves client data for the Preparation Brief prompt template. |
| Goals | Meeting Concierge: Periodic Create New Goals Or Update Existing Goals FSC Package | Creates or updates financial goals based on meeting outcomes. |
| Calendar | Meeting Concierge: Create Meeting from Event FSC Package | Scans calendar events and creates meeting playbook records for matching meeting definitions. |

## Lightning Components

Add these components to record pages and home pages to show meeting information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d137163e670">Name</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e673">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d137163e676">Supported Pages</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Name" headers="d137163e670">Today’s Meeting</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e673">Shows today's meetings as a horizontal list of cards. On Account, Lead, or Contact
          pages, shows meetings for that record. On the Home page, shows all of today's
          meetings.</td>
        <td class="slds-cell-wrap" data-label="Supported Pages" headers="d137163e676">All record pages</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Name" headers="d137163e670">Agentforce Meeting Concierge</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e673">Show meeting preparation, in-session, and follow-up content for a meeting
          record.</td>
        <td class="slds-cell-wrap" data-label="Supported Pages" headers="d137163e676">Meeting Playbook record page</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Name" headers="d137163e670">Meeting Highlights</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e673">Shows a configurable highlights panel for the current meeting playbook
          record.</td>
        <td class="slds-cell-wrap" data-label="Supported Pages" headers="d137163e676">Meeting Playbook record page</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Name" headers="d137163e670">Upcoming Meetings</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d137163e673">Show upcoming meetings for an Account in a vertical card list. Show the closest
          upcoming meetings first.<p>For households you'll see all meetings for all members of a
            household.</p>
        </td>
        <td class="slds-cell-wrap" data-label="Supported Pages" headers="d137163e676">Account record page</td>
      </tr>
    </tbody></table>

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&language=en_US)
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&language=en_US)
- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)
- [Transform the Individual Data Model to Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_person_accounts.htm&language=en_US)
- [Customize Your Data View](https://help.salesforce.com/s/articleView?id=xcloud.listviews_parent.htm&language=en_US)