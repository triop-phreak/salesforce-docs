---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c112b13a26b5c63bb1fbfee0cbd977211375cd0939636389465ecdbc352d8944
title: Build Your Engagement Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_setup_agent_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_agent_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55beb8b468f5313b464153c9ae3767cb769640a76d8c3dff6583d5f5e760c06b
description: Configure the details of your Engagement agent based on when and how often you want the agent to perform outreach. Select the agent’s language and tone, and when to assign prospects to the agent automatically. Then to start working prospects, activate your agent.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Build Your Engagement Agent

Configure the details of your Engagement agent based on when and how often you want the agent to perform outreach. Select the agent’s language and tone, and when to assign prospects to the agent automatically. Then to start working prospects, activate your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22223e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22223e59 ">To view and configure agents in Agentforce Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22223e59 ">
              <p>Configure Engagement Agent</p>
              <p>AND</p>
              <p>Sales Engagement Cadence
                Creator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Automated Actions User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22223e59 ">To upload files to a <span>Data 360</span> data library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22223e59 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work that the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

Watch the video to see how to build your Engagement agent.

1. **Create Your Agent**
    1. On the Salesforce Go Agentforce for Sales page, in the Build and Manage Agent section, click **Build Agent**.
        
        The Sales Agent Configuration page appears, showing a list of any previously configured agents.
    2. To build an agent, click **Configure a New Agent**.
    3. On the Select Agent Template page, click the **Engagement** tile.
    4. On the Getting Started page, select the user record you specified earlier for your agent.
    5. Fill in the agent details including the internal name shown to Salesforce users, your company name, the language you want the agent’s emails to use. Enter a clear description of your company.
        
        The agent uses your company description to help build its emails and answer prospect questions.
    6. Click **Save and Continue**.
2. **Email Settings**
    1. On the Email Settings page, enter a primary value proposition and key achievements of your business. To see an example of each, click **Show Example**.
        
        The agent uses the text that you enter to help craft its emails and answer prospect questions.
    2. Provide the Agent with Core Messaging and Positioning
        
        Define your core messaging and rules so that agents can provide customers with information in your company context and brand.
        
        - Rules are evaluated in numerical order. The agent only uses instructions from the first rule that matches a lead or contact.
        - The agent must have field-level access to the fields in your engagement rules. If it doesn’t, the rule returns as false.
    3. If you’re building your agent from the earlier Engagement (Legacy) template, select whether you want the agent to **Send as Seller**. When this setting is on, the agent uses the prospect record owner’s email address, signature, and business hours. The agent also includes an AI disclosure at the beginning of each generated email. Prospect record owners need a working email address connected to Inbox and need Einstein Activity Capture turned on. If the owner’s email becomes disabled, the agent can’t send emails to their prospects.
        
        If you’re building your agent from the newer Engagement template, set up Send as Seller in the Cadence Settings for your agent. Cadence Settings are in the Agentforce Builder found in Agentforce Studio. This setting applies to this and all future versions of the agent that you create.
    4. If you’re building your agent from the earlier Engagement (Legacy) template, to let prospect record owners review, edit, and approve agent emails before they’re sent, turn on **Require Manual Approval**.
        
        To select between standard and custom review settings, click Email Review Settings. Standard settings allow you to select which outreach types to review, and what action to take if the review doesn’t happen. To flag emails for review according to a custom set of field criteria, use Custom settings.
        
        For Standard settings, select:
        
        - Which types to queue for manual review—Initial Outreach or all outreach.
        - The length of the review window—the range is one hour to 14 days.
        - What to do if the review window expires—cancel the outreach or send it anyway.
        
        For Custom settings, select a custom flow that determines which emails to queue for manual review. Create the flow before selecting it in the agent configuration. For an example flow, see [Use a Flow to Queue Specific Agent Emails for Manual Review (Optional)](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_rbs_flow_example.htm&release=264.0.0&type=5 "To queue agent emails for manual review according to a custom set of criteria, build a flow that the agent can use to know which emails to queue. For example, you could choose to review only emails to leads in a certain geography such as Seattle, Washington USA, or industry such as Financial Services for review.").
        
        Emails awaiting review appear in the Activity Timeline and the Engagement Monitoring page. If Send as Seller is also on for the agent, drafted emails omit the AI disclosure. Only the record owner can approve emails sent on their behalf.
        
        If you’re building your agent with the newer Engagement template, set up Require Manual Approval in the agent’s Cadence Settings in the Agentforce Builder found in Agentforce Studio.
    5. If you’re building your agent from the earlier Engagement (Legacy) template, select the maximum number of emails you want the agent to send, including both the intro and nudge emails.
        
        Nudges are follow-up emails sent if the prospect doesn’t reply to the initial outreach email.
        
        If you’re building your agent with the newer Engagement template, set the number of emails to send in the agent’s Cadence Settings in the Agentforce Builder found in Agentforce Studio.
    6. Select the Message Tone for your agent to use.
    7. Set the AI Disclosure and Opt-Out Message.
        
        The AI disclosure and opt-out message appear at the end of each email that the agent generates. In the opt-out message, include instructions on how to reply to opt out of emails.
    8. Select a meeting assignee type for scheduling meetings.
    9. From the menu, select which group or user to assign meetings to.
    10. Enter a meeting title. This title is visible to customers on calendar invites.
    11. Select the meeting’s duration.
    12. Select a user who has Inbox enabled as the fallback assignee.
    13. To preview an initial outreach email, use the Preview Email panel. Select a prospect record and then select Initial Outreach from the menu. Click **Generate Preview**.
        
        You can update the fields until you’re satisfied with the preview emails. You can also make changes later if needed.
    14. Click **Save and Continue**.
3. **Test Agent Responses**
    1. On the Test Agent Responses page, you can preview how your agent answers questions by referencing the text, HTML, or PDF files you uploaded to Data 360.
    2. In the Preview Email panel, select a prospect record and enter a question in the chat field.
        
        The agent generates an email answering your question. If you aren’t satisfied with the answer email, you can upload more or different files on this page or later in Data Cloud Setup.
    3. When you’re satisfied, click **Save and Continue**.
4. **Prospect Assignment Rules**
    1. On the Assign Prospects page, click the toggles to enable the objects you want the agent to work with.
        
        Depending on your settings, you can select leads, contacts, and person accounts.
    2. Select the field conditions for automatically assigning new or updated records to the agent for outreach. If you choose to assign records to the agent upon record update, only an update to one of the fields you specify triggers the assignment.
        
        You can set separate conditions for leads, contacts, and person accounts.
    3. When you’re finished, click **Save and Continue**.
5. **Turn On Qualification (Optional)**
    
    Configure your agent to qualify prospects automatically before scheduling a meeting.
    
    After you turn on Qualification for an agent, you can’t turn it off. If you want an agent to stop qualifying prospects, deactivate the agent and build a new one.
    
    1. Go to the Qualification Settings page of Sales Agent Configuration for your Inbound Lead Generation agent.
    2. Click **Turn on Qualification**.
    3. Click **Continue**.
    4. In the Data Collection section, enter and then click the field names you want the agent to collect, one at a time.
    5. In the Set Qualification Guidance section, enter a description of your ideal customer profile.
    6. Enter the qualifying questions that your sales reps ask to determine a prospect’s interests, needs, and urgency.
    7. Click **Continue**.
6. **Review and Activate Your Agent**
    1. The Review and Activate page shows the settings you’ve selected. You can review specific fields by clicking the buttons. To make changes, click **Back**.
        
        You can continue to preview the agent output on this page as well.
    2. When you’re satisfied, click **Activate Agent**.
        
        Your assignment rules take effect and sales users with the Use Engagement Agent permission can begin assigning records to the agent manually.
    3. When the agent is active, a confirmation page appears. To see a list of records and other key metrics about how the agent is working, click **Go to Control Center**.
        
        When you first activate your agent, Control Center appears mostly empty until you begin assigning prospects to the agent.

#### See Also

- [Select Files to Upload](https://help.salesforce.com/s/articleView?id=ai.data_library_file_upload.htm&type=5&language=en_US)
- [Manage Data Sources](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&type=5&language=en_US)