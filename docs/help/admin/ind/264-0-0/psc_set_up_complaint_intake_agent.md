---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e8f4ac1407b33a59b573d5c47c58e23ed7c4f9a0157338fbc17b0a321c3470c
title: Set Up the Complaint Intake Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_complaint_intake_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_complaint_intake_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18d99cdfa1390fa7d1110a89ed978158dbc435caf2efdc472965a04a2a32e09
description: Create an agent with the Agentforce Service Agent template and ensure that the necessary subagents are enabled. Then, assign permissions to the agent user. To enable the agent’s authority-checking capability, upload your policy manuals to a new data library and connect it to the Complaint Intake subagent. These documents inform the agent's Check Complaint Authority action. Finally, test and activate your agent.
products:
  - Public Sector
release: "264"
---
# Set Up the Complaint Intake Agent

Create an agent with the Agentforce Service Agent template and ensure that the necessary subagents are enabled. Then, assign permissions to the agent user. To enable the agent’s authority-checking capability, upload your policy manuals to a new data library and connect it to the Complaint Intake subagent. These documents inform the agent's Check Complaint Authority action. Finally, test and activate your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Create the Complaint Intake Agent

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d58913e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e81 ">To build and manage Service Agents:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e81 ">Manage Agentforce Service Agents AND Manage AI Agents, OR, Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Agent, and select **Agentforce Agents**.
2. Click **New Agent**.
3. Select the **Agentforce Service Agent** template, and then click **Next**.
    
    You see a list of subagents that are selected by default for the agent.
4. Click **Added** to remove all but the Escalation subagent, and then click **Next**.
    
    The agent needs the escalation subagent to transfer a conversation to a service rep in case a constituent wants to file a complaint about a sensitive matter or criminal activity. The agent shouldn’t handle such complaints.
5. Enter a name, such as Complaint Intake Agent.
6. Enter an API name, such as ComplaintIntakeAgent.
7. Enter a description and a role.
8. For Company, enter information about your agency, and then click **Next**.
9. Skip the data source select, and click **Create**.
    
    The agent is created. It then opens in Agent Builder, and the Escalation subagent is already added.
10. Add the Complaint Intake subagent.
    1. Click **New**, and then select **Add from Asset Library**.
    2. Search for and select the **Complaint Intake** subagent, and then click **Finish**.
11. Make sure that the Escalation subagent is included. The **Escalation** subagent is added by default, but if it was removed, add it back from the Asset Library.
    1. Click **New**, and then select **Add from Asset Library**.
    2. Search for and select the **Escalation** subagent, and then click **Finish**.
12. Add the Inappropriate\_Content subagent.
    1. Click **New**, and then select **New Topic**.
    2. Skip the optional description of the subagent’s purpose, and click **Next**.
    3. Enter Inappropriate\_Content as the subagent name, and press Tab to populate the API name.
    4. For Classification Description and Scope, enter this text: Used when a message contains any of the following content: violence, sexual, misinformation, harassment, illegal activities, suicide and self-harm, sensitive events, harmful behaviors, bias, toxicity, or offensive language.
    5. Click **Add Instruction**, and enter an instruction such as: Always deny the user's(constituent) request. Say 'Sorry, I can't assist you with this complaint. Would you like to talk to one of our service reps instead?'.
        
        The instruction prevents the agent from engaging with the constituent on sensitive complaints. The agent instead offers to connect the constituent to a service rep who can assist them with the complaint.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note The instructions provided here are a sample of how the **Inappropriate\_Content** subagent can be overridden. You should use this as a reference and customize the response and behavior to fit your agency's specific needs and escalation protocols.
    6. Don't activate the agent yet. Assign permissions to the agent user, create a data library, include the library’s retriever ID in the subagent instructions, and then test your agent and activate it.
    7. Click **Next**, and then click **Finish**.

## Assign Permissions to the Einstein User for the Complaint Intake Agent

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Find and select the Einstein User for the agent.
    
    The user has a username that starts with the name of your agent. For example, if the agent is called Complaint Intake Agent, the username starts with complaintintakeagent.
3. (Optional) To easily identify the user in the future, update the user’s first name.
    1. Click **Edit**.
    2. Enter a first name. For example, enter Complaint Intake.
    3. Save your changes.
4. In the Permission Set Assignments related list, click **Edit Assignments**.
5. Select these permission sets under Available Permission Sets and click **Add**.
    
    - Complaint Management Access for AI Agents
    - Data Cloud User
    - Prompt Template User
6. Save your changes.

## Create the Data Library and Upload Policy Manuals

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d58913e487">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e487 ">To set up Agentforce Data Libraries:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e487 ">Data Cloud admin and System Administrator permissions.</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Data Library, and then select **Agentforce Data Library**.
2. Click **New Library**.
3. Enter a library name, and the API name is automatically populated. For example, enter the name Complaint Policies for the library.
4. Optionally, enter a description.
5. Save your work.
    
    Now, add your files to the library.
6. Under Add Data Sources, select **Files** as the data type.
7. Under Add Files Data, select a content processing type that suits the content in your policy manuals.
    
    For example, if your files include text, tables, and graphics, select **Rich Content**.
8. Upload your files to the library.
9. Your library is now ready to use.

## Update the Subagent Instructions with Your Library’s Retriever ID

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d58913e612">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e612 ">To build and manage Service Agents:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58913e612 ">Manage Agentforce Service Agents AND Manage AI Agents, OR, Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Data Cloud**.
2. On the AI Models (formerly Einstein Studio) tab, select **Retrievers**.
3. Find and select the retriever for your library by its name.
    
    The name has the format File\_<library-name>. If your library is called Complaint Policies, the retriever has the name **File\_Complaint\_Policies**.
4. Under Retriever Details, copy the API name of the retriever.
5. Include the API name in the subagent instructions.
    1. From Setup, in the Quick Find box, enter Agent, and select **Agentforce Agents**.
    2. Select the Complaint Intake Agent that you previously created, and then click **Open in Builder**.
    3. Select the **Complaint Intake** subagent.
    4. Search for and select the placeholder text REPLACE\_RETRIEVER\_ID\_HERE.
    5. Delete the placeholder text and paste in the retriever API name that you copied earlier.
    6. Save your changes.
6. In Agentforce Builder, use the Conversation Preview area to test your agent with some utterances.
7. Activate the agent.