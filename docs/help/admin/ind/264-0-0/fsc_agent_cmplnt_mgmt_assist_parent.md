---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65fac6d4e6b19e25c651ba02f0c02dfe9cdf74fc8fb925029c89858fae95bd05
title: Complaint Management Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_cmplnt_mgmt_assist_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_cmplnt_mgmt_assist_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f29e4d7345e6f6603322fe9ce6e7088eef8b755ee4005b3a3ea5f03d9fee163a
description: Complaint Management Assistance provides a prebuilt subagent and actions that help complaint handlers automate investigations and streamline resolutions. Instead of switching context between multiple screens, handlers can use natural language to search historical data for proven resolution strategies and common patterns. Based on the resolution summaries of similar complaints, the agent also suggests next steps to resolve the current complaint. The agent also assists handlers in quickly generating audit-ready resolution notes, updating complaint records, and drafting customer communications that properly apply regulatory disclaimers.
products:
  - Financial Services
release: "264"
---
# Complaint Management Assistance

Complaint Management Assistance provides a prebuilt subagent and actions that help complaint handlers automate investigations and streamline resolutions. Instead of switching context between multiple screens, handlers can use natural language to search historical data for proven resolution strategies and common patterns. Based on the resolution summaries of similar complaints, the agent also suggests next steps to resolve the current complaint. The agent also assists handlers in quickly generating audit-ready resolution notes, updating complaint records, and drafting customer communications that properly apply regulatory disclaimers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note

Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US&type=5) before you implement Agentforce for your company as per your requirements.

The Complaint Handling subagent includes these actions, prompt templates, and associated flows. To configure any element of the flows, see [Automate Your Business Processes with Salesforce Flow](https://help.salesforce.com/s/articleView?id=platform.platform_automation.htm&language=en_US). To configure any element of the prompt template, see [Manage Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_manage_prompt_templates.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202442e96">AGENT ACTION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202442e99">REFERENCE ACTION TYPE &amp; NAME</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202442e102">DESCRIPTION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202442e105">EXAMPLES OF WHAT CAN BE CONFIGURED</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="AGENT ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e96 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_assst_find_similar_cmplnt.htm&amp;language=en_US" target="_blank">Find Similar Complaints</a></td>

          <td data-label="REFERENCE ACTION TYPE &amp; NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e99 ">Flow: Get Similar Complaints</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e102 ">
            <p style="margin-bottom:0;">Searches historical records to find related complaints that match the meaning of
              the issue being reported. The flow calls the findSimilarComplaints invocable action,
              which queries the search index and returns matched historical complaints. The
              results include the complaint’s name, subject, description, status, resolution
              summary, priority, type, subtype, and product type.</p>
          </td>

          <td data-label="EXAMPLES OF WHAT CAN BE CONFIGURED" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e105 ">Configure the search index name to point to the search index configured in your
            org. Optionally filter results by complaint status such as Resolved, Submitted, or In
            Progress.</td>

        </tr>
        <tr class="">
          <td data-label="AGENT ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e96 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_assst_gnrte_res_note.htm&amp;language=en_US" target="_blank">Generate Resolution Note</a></td>

          <td data-label="REFERENCE ACTION TYPE &amp; NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e99 ">
            <p>Prompt Template: Generate Resolution Note</p>
            <p style="margin-bottom:0;">Flow: Get Public Complaint and Related Record Details</p>
          </td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e102 ">
            <p style="margin-bottom:0;">Generates a concise, factual, and audit-ready resolution summary for public
              complaint records. The prompt template triggers the Get Public Complaint and Related
              Record Details flow. This flow retrieves the associated case, tasks, comments, and
              action plans, and sends those details to the prompt template to use in the
              resolution summary.</p>
          </td>

          <td data-label="EXAMPLES OF WHAT CAN BE CONFIGURED" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e105 ">Adjust the prompt template instructions to adhere to specific company phrasing,
            or configure the underlying flow to match your business logic and validation
            requirements.</td>

        </tr>
        <tr class="">
          <td data-label="AGENT ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e96 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_asst_draft_cust_rspns.htm&amp;language=en_US" target="_blank">Draft Customer Response</a></td>

          <td data-label="REFERENCE ACTION TYPE &amp; NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e99 ">Flow: Get Complaint and Case Details</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e102 ">
            <p style="margin-bottom:0;">Collects and formats the complaint, account, and case details into an aggregated
              text variable, which is then passed to the standard Draft or Revise Email action to
              generate the final customer correspondence.</p>
          </td>

          <td data-label="EXAMPLES OF WHAT CAN BE CONFIGURED" class="slds-cell-wrap" style="vertical-align:top;" headers="d202442e105 ">
            <p style="margin-bottom:0;">Configure this flow to match your business logic and validation requirements.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Explore and Learn

Watch this video to understand how you can use Complaint Management Assistance.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Complaint Management Assistance](https://salesforce.vidyard.com/watch/uVpQuXBkdvXsuVhfRcKBZv).

- **[Considerations for Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_considerations_cmplnt_mgmt_assist.htm&release=264.0.0&type=5)**  
    Before creating an agent by using the Complaint Management Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Setup and Configuration of Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_setup_cmplnt_mgmnt_assist.htm&release=264.0.0&type=5)**  
    Automate routine complaint investigation and resolution tasks for complaint handlers by using conversational AI. Use the Complaint Management Assistance template to build an Agentforce Employee Agent that takes quick action on complaint records.
- **[Complaint Management Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_cmplnt_mgmnt_assist_subagent_ref.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.
- **[Work with Complaint Management Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_work_with_complnt_mgmnt_assist.htm&release=264.0.0&type=5)**  
    Helps complaint handlers investigate complaints, search for similar historical complaints, and suggest next steps based on resolution summaries. Complaint handlers can also generate audit-ready resolution summaries, update complaint fields, and draft customer responses by using natural language.