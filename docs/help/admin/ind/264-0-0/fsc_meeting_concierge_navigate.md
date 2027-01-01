---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6197a275a71c7a9d42ae099c952b267a09e834f4a573b95e76c86246e95041f0
title: View and Explore a Meeting Concierge Playbook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_meeting_concierge_navigate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_navigate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb6be1becea8331cf75f0847a0de9b707d3b628fa3dfea7dac8502f2da91e2b9
description: Explore the three-stage Meeting Concierge playbook structure and the function of each card.
products:
  - Financial Services
release: "264"
---
# View and Explore a Meeting Concierge Playbook

Explore the three-stage Meeting Concierge playbook structure and the function of each card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d58384e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">To use Financial Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">
              <p>Financial Services Cloud Foundations</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC
                Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">To use Meeting Concierge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">Einstein for Financial Services</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">To use Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">
              <p style="margin-bottom:0;">Action Plans</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58384e68 ">
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

A Meeting Concierge playbook has three stages:

- **Pre-Meeting Preparation**: Gather context and documents to prepare the advisor brief before the meeting.
- **In-Meeting Facilitation**: Manage the agenda, capture key points, and document outcomes during the meeting.
- **Post-Meeting Follow-Up**: Summarize key takeaways, identify action items, and start follow-up workflows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The cards and actions that appear in each stage vary depending on your Salesforce admin's playbook configuration.

1. From the App Launcher, find and select **Agentforce Meeting Concierge**, and then select **Meeting Playbook**.
2. Select a meeting playbook.
    
    To update the meeting playbook structure to fit the meeting agenda, click Change Playbook Definition. Select a meeting playbook definition and save your changes.
3. Click **Refresh** to refresh all cards.
4. Click **Pre-Meeting Preparation**.
    1. Click **Generate Discussion Guide** to generate a discussion guide based on the preparation brief.
    2. Select the **Client Summary** card.
        
        View a summary of recent interactions and account details in a structured brief.
        
        Cited Sources lists resources used directly in the AI-generated content. References lists resources related to the generated content, but not used directly. For household records, each source also shows the related household members so that advisors can locate more details.
    3. Select the **Meeting Preparation Tasks** card.
        
        View a structured pre-meeting checklist. Create, edit, and complete action plan items to prepare for the meeting.
    4. Select the **Documents** card.
        
        Upload documents and select to summarize, include in meeting preparation, or mark as client-facing.
    5. Select the **Meeting Preparation Brief** card.
        
        View a custom agenda based on client goals and portfolio performance. Click **Edit** to update the meeting brief.
    6. Select the **Attendee Management** card.
        
        View a list of meeting attendees.
5. Select **In-Meeting Facilitation**.
    1. Click **Generate Meeting Follow Up** to open the Meeting Follow-Up Summary window in the Post Meeting tab. Generate a post meeting summary based on meeting notes.
    2. Select the **Meeting Discussion Guide** card.
        
        View a structured meeting agenda. Click **Edit** to update the meeting guide.
    3. Select the **Meeting Notes and Documents** card.
        
        Capture meeting notes by using audio transcribing, typed notes, or uploaded recordings. Meeting notes appear as attachments on the Meeting Discussion Guide and Documents cards.
        
        AI-Summarized Formats are files types that AI processes and includes content in the Meeting Follow-Up Summary. Upload-Only Formats are file types that are available for reference but excluded from the summary.
    4. Select the **Documents** card.
        
        Upload documents and select to summarize, include in meeting preparation, or mark as client-facing.
6. Select **Post-Meeting Follow-Up**.
    1. Select the **Meeting Follow-Up Summary** card.
        
        View a draft meeting summary and key decisions for advisor review.
    2. Select the **Agentforce Actions** card.
        
        View and act on post-meeting follow-up actions.
    3. Select the **Meeting Follow-Up Tasks** card.
        
        View tasks and a structured post-meeting checklist.
    4. Select the **Documents** card.
        
        Upload documents and select to summarize, include in meeting preparation, or mark as client-facing.