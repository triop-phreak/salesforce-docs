---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fddc8b636a11f900650a9bcfeb783808e8126cf8789d84491f03297d367791a2
title: Upload Test Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1efe7f8aa33d0b75bc4ba1ee122dae8ecbcae68edfcbc26072ee1e84e2c88701
description: To use your own scenarios, upload a CSV file.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Upload Test Cases

To use your own scenarios, upload a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_upload__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_upload__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_upload__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_upload__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
              <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138547e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138547e123 ">To create and run tests in Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138547e123 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138547e123 ">To upload files to Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138547e123 ">File Upload permissions. See <a href="https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&amp;type=5&amp;language=en_US" target="_blank">Configure File Upload and Download Security
                Settings</a></td>

          </tr>
        </tbody>
      </table>

Before uploading, download the CSV template and review the required columns. The template columns vary based on your test scope and the options you selected in Define Test Conditions.

Each scorer maps to a column in your template and to the columns that hold its results in the test suite you download after a run. Rows follow the order of the template columns.

**Turn-level testing**

  
| CSV Template Header | Associated Scorer | Description |
| --- | --- | --- |
| Conversation History | N/A | Appears when you select **Include conversation history** in Define Test Conditions. Provide prior turns as a JSON array of role-message pairs. For example, `[{"role":"user","message":"Show me all accounts"},{"role":"agent","message":"You have account A and account B."}]` |
| Utterance | N/A | Required. The user input to send to the agent for each test case. |
| Expected Subagent | Subagent Assertion | The subagent you expect the agent to route to. Results appear in the Subagent Evaluation and Actual Subagent columns. Actual Subagent shows the subagent the agent selected. |
| Expected Actions | Action Assertion | The agent actions you expect to be called, formatted as a Python-style list. For example, `['GetRecordDetails', 'SummarizeRecord']`. Results appear in the Action Evaluation and Actual Actions columns. Actual Actions shows the actions the agent called. |
| Expected Response | Response Evaluation | A reference response used to score the agent's actual output. Write the response you expect, not instructions about the response. Instructions like "the agent should mention the order number and be polite" produce inaccurate scores. Results appear in the Response Evaluation and Agent Response columns. |
| Expected Response Format | Response Format Assertion | A list of the names of the components you expect the agent to render the response in. Results appear in the Response Format Assertion and Actual Response Formats columns. Response Format Assertion shows PASS or FAIL. Actual Response Formats shows the list of response formats that rendered. |
| Connections | Response Format Assertion | The surface you want to test on, formatted as JSON. For example: `{"surface_config":{"surfaceType":"CustomerWebClient"}}`. The value must be a connection your agent has: a standard type such as CustomerWebClient, Messaging, NextGenChat, ServiceEmail, Telephony, UnifiedEmail, Slack, or WhatsAppBusiness, or the name of a custom connection. If your agent doesn't have the connection, the cell shows an error and the test runs without one. |
| Context Variable | N/A | Appears for each field you select when you enable **Include context variables** in Define Test Conditions. One column is added per variable and filled with the value you entered. Change the value for individual test cases, or leave a cell blank if a value doesn't apply. |
| N/A | Completeness | Checks whether the agent covered all the important information expected from the utterance. Results appear in the Completeness Evaluation column. |
| N/A | Coherence | Assesses whether the response is grammatically correct, conversational language rather than raw data like JSON. Results appear in the Coherence Evaluation column. |
| N/A | Conciseness | Assesses whether the response is short but accurate. Results appear in the Conciseness Evaluation column. |
| N/A | Latency | Test execution time, measured in milliseconds. Results appear in the Latency (ms) column. |

**Conversation-level testing**

  
| CSV Template Header | Associated Scorer | Description |
| --- | --- | --- |
| Conversation History | N/A | Appears when you select **Include conversation history** in Define Test Conditions. Provide prior turns as a JSON array of role-message pairs. For example, `[{"role":"user","message":"Show me all accounts"},{"role":"agent","message":"You have account A and account B."}]` |
| Scenario | N/A | Required. A plain-language description of the scenario the simulated user follows during the conversation. |
| Expected Actions | Actions Evaluation | The agent actions you expect to be called across the conversation, formatted as a Python-style list. For example, `['GetRecordDetails', 'Get_Meeting_Link']`. Results appear in the Action Evaluation and Actual Actions columns. Actual Actions shows the actions the agent called. |
| Expected Subagents | Subagent Evaluation | The subagent you expect the agent to route to during the conversation. Results appear in the Subagent Evaluation and Actual Subagent columns. Actual Subagent shows the subagent the agent selected. |
| Success Criteria | Success Criteria | The outcome you expect from the conversation, written for this test case. For example, "Confirms the meeting date and time and shares the meeting link." |
| Expected Response Format | Response Format Assertion | A list of the names of the components you expect the agent to render the response in. Results appear in the Response Format Assertion and Actual Response Formats columns. Response Format Assertion shows PASS or FAIL. Actual Response Formats shows the list of response formats that rendered. |
| Connections | Response Format Assertion | The surface you want to test on, formatted as JSON. For example, `{"surface_config":{"surfaceType":"CustomerWebClient"}}`. The value must be a connection your agent has: a standard type such as CustomerWebClient, Messaging, NextGenChat, ServiceEmail, Telephony, UnifiedEmail, Slack, or WhatsAppBusiness, or the name of a custom connection. If your agent doesn't have the connection, the cell shows an error and the test runs without one. |
| Context Variable | N/A | Appears for each field you select when you enable **Include context variables** in Define Test Conditions. One column is added per variable and filled with the value you entered. Change the value for individual test cases, or leave a cell blank if a value doesn't apply. |
| N/A | Task Resolution | Returns a pass or fail based on whether the agent resolved the user's issue. Results appear in the Task Resolution Evaluation column. |

1. For conversation-level testing, under **Select Conversation Output**, choose how conversations are delivered to your agent.
    
    - Text only. Conversations are delivered as text.
    - Text and voice. Conversations are delivered as text and as audio. Results include an audio recording of the simulated conversation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Agentforce Employee Agents support only text outputs in the Testing Center.
    
    ![The data tab with upload test cases selected and a CSV uploaded.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_testing_center_upload.png)
2. Under **Select Customer Personas**, choose the persona that best matches your expected user base.
    
    Customer personas simulate real-world conditions such as background noise, natural conversation flow, accents and phonetic spelling, incomplete information, and verification issues.
3. To use your own test scenarios from a CSV, select **Upload test cases**.
4. To get the CSV template for your configuration, click **Template**. Fill in your test cases and save the file.
    
    The template columns reflect the test scope and conditions you selected earlier. If you included context variables, each variable column is filled with the value you entered, so you only need to edit the rows that need a different value. See the column reference above for details on what each column requires.
5. Under **Attachment**, click **Upload Files**. Select your completed CSV file and, when the upload is complete, click **Done**. You can run up to 1,000 tests per file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note For conversation-level testing, each uploaded conversation can include up to 20 turns.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)
    
    Tip The column order in the template may differ from the column order in files you download from the test results grid. Verify your column order matches the template before uploading.
6. Click **Next**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)
    
    Tip You can fine-tune AI-generated test cases by downloading the AI-generated test case CSV file, making your changes, and then reuploading the CSV file to the testing center.