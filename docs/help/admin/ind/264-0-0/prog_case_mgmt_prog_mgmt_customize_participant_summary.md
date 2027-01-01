---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abfe892e38b62ed511d09f6dc6a2586269a249c84eae8b3b3bb3d016ce9ae396
title: Customize the Participant Summary Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_customize_participant_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_customize_participant_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc4a457c7c47a465ee0860b184a7761739f5bc70786be34bed5e5f13c82c36af
description: Customize the Participant Summary subagent grounding flow, record limits, and summary format to fit your organization's data model and needs.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Customize the Participant Summary Subagent

Customize the Participant Summary subagent grounding flow, record limits, and summary format to fit your organization's data model and needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofits Add On license, or the Agentforce 1 Nonprofit Edition, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13684e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">To customize flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">To customize prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">To access the summary prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">Programs Assistive AI permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">To view the grounding flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13684e73 ">View Flow</td>

          </tr>
        </tbody>
      </table>

The Participant Summary subagent uses the Get Participant Summary Details flow to retrieve grounding data for the Prepare Participant Summary prompt template. Review and configure this flow before going live so that it works correctly for your org.

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Open the **Get Participant Summary Details** flow.
3. Remove unused object paths.
    
    The flow includes paths for every object you can include in a participant summary. If you don’t use a particular object, remove its path from the flow to prevent errors.
    
    1. Locate the **Include \[Object\]?** Decision element for the object you want to remove.
        
        For example, if your org doesn't use Intake and Application Forms, find the **Include Application Forms?** Decision element.
    2. Delete the Decision element and all of its child paths.
    3. Repeat for each unused object.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_important.png)
    
    Important If you leave unused object paths in the flow, and those objects are inaccessible in your org, the flow encounters errors at run time. If a user doesn't have access to an object, the flow doesn’t return records for that object and doesn’t throw an error.
4. Adjust record limits.
    
    To prevent exceeding the character limits while sending grounding data to the large language model, the flow includes maximum record count constants for each object. If you reach these limits, records stop being added to the grounding data without notifying the user.
    
    1. In the flow Resources panel, open the **Toolbox**.
    2. Locate the **Constant** for the object you want to adjust.
        
        For example, to allow the retrieval of more interactions, find the **MaximumInteractions** constant.
    3. To set a new maximum, edit the **Value** field.
    4. Repeat these steps for each object for which you want to adjust the limit.
5. Customize the summary format.
    
    The flow uses two Text Template resources that inject prompt instructions into the Prepare Participant Summary prompt template at run time. These resources are added in the Add Initial Prompt Instructions element.
    
    - **DetailedSummaryTextTemplate**: Used when there isn’t an object filter (full summary)
    - **ShortSummaryTemplate**: Used when there’s an object filter (targeted summary)
    
    1. In the flow Resources panel, open the **Toolbox**.
    2. Locate and open the **Text Template** resource you want to edit (`DetailedSummaryTextTemplate` or `ShortSummaryTemplate`).
    3. Edit the template text to adjust the structure, sections, or formatting of the generated summary.
6. Save and activate the flow.
7. Change the default time horizon.
    
    When a user requests a participant summary without specifying a date range, the agent defaults to 90 days. You can change this default by updating the agent instructions.
    
    1. Open the App Launcher, enter Agentforce, and select **Agentforce Studio**.
    2. Open your Participant Management agent.
    3. In the agent instructions, locate the text that specifies the default time range.
    4. Update the number of days to your preferred default.
        
        For example, change "90 days" to "180 days" or "365 days".
    5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note While testing the Prepare Participant Summary prompt template directly in Prompt Builder, always provide a value for the Number of Days. In production, the agent supplies this value automatically (defaulting to 90 days or your customized default).

The Participant Summary subagent now uses your customized flow configuration while generating summaries.