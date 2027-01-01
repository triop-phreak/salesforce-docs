---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a83ebecb5b0caa441e0d97e550ec343f06bdc3640b801ebbec9068f744ddc1f6
title: Use Q&A Calibration to Improve Accuracy in Tableau Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_qa_calibration.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19189e1e633b15bedc44bb7d04d6d8576f661ea335d0bd36e1b6205a520276d8
description: When Q&A Calibration is enabled in Tableau Next, analysts and data experts can test and verify questions and answers for Tableau Agent with the Data Analysis subagent, based on the selected analytics agent and its associated semantic model. Through evaluating questions to determine if questions are accurate (verified) or inaccurate, analysts can provide valuable input that your analytics agents can use to respond consistently and accurately to semantically similar questions.
products:
  - Tableau Next
release: "264"
---
# Use Q&A Calibration to Improve Accuracy in Tableau Agent

When Q&A Calibration is enabled in Tableau Next, analysts and data experts can test and verify questions and answers for Tableau Agent with the Data Analysis subagent, based on the selected analytics agent and its associated semantic model. Through evaluating questions to determine if questions are accurate (verified) or inaccurate, analysts can provide valuable input that your analytics agents can use to respond consistently and accurately to semantically similar questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61289e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61289e54 ">To use Q&amp;A Calibration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61289e54 ">
              <p>Tableau Next Platform Analyst permission set</p>
              <p>Tableau Next Analyst permission set</p>
              <p style="margin-bottom:0;">Edit permission for the relevant semantic model</p>
            </td>

          </tr>
        </tbody>
      </table>

Semantic definitions are integral to the accuracy of the analytics agent. Every organization knows its data, its semantic model, and its business preferences. The input your experts can provide through Q&A Calibration helps to calibrate and tune your semantic definitions to fit the context of your organization.

![List of questions for Tableau Agent saved in the question bank for a semantic model. Questions can be evaluated as verified or inaccurate.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_qa_calibration_question_list.png)

Verified questions are saved in a repository with the related semantic model. When a user asks a question, Tableau Agent considers questions from the agent's semantic model question bank and grounds the answer with relevant context. When your users ask similar questions, the agent can respond consistently with verified answers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note The number of verified questions is limited to 100 questions per semantic model.

Because Q&A Calibration uses the Data Analysis subagent, you will need to confirm that Tableau Agent and Data Analysis are enabled in Tableau Next settings.

1. In Tableau Next, click **Q&A Calibration**.
2. In the Agent search field, click and select an agent or enter the name of an agent and select the agent from the list.
3. In the question bank page, click **Add**.
4. Select a semantic model, and then enter a question in the Agentforce pane. The question is added to the question bank list as New. You can also view the semantic query that is generated from the question.
5. Click a question in the list to open a preview in Agentforce and prompt the agent to analyze the question.
6. For Classification, select **Verified** or **Inaccurate**.
    
    - For Verified, click **Mark as Verified** to confirm. By selecting Verified, you are coaching the agent with positive examples to train the agent for consistency and accuracy. This saves the classification and opens the Calibration Suggestion pane with For suggestions on how you can calibrate the answer. If a user asks the same or a similar question, that answer will be suggested as part of the utterance to the agent.
    - For Innacurate, select a classification reason. Enter the answer you expected, and then click **Save & Suggest Calibration**.
        
        This saves the classification and opens the Calibration Suggestion pane with For suggestions on how you can calibrate the answer.
        
        For each suggestion you want to explore, click **Calibrate**. Tableau Next will provide options for making adjustments in the semantic model.
    
    If you select Calibrate, you'll need editing permission to access and edit the relevant semantic model.
7. For Inaccurate responses, add context about why the answer was inaccurate. The following options are possible, but not all of them appear every time:
    
    - Unrecognized term in question
    - Additional fields need to be included in the answer
    - Wrong fields were used
    - Calculation not supported
    - Wrong calculation used
    
    The Calibration Suggestion panel provides information on how to address the issue. For example, it might suggest you create a new business preference, select a new field, or update a calculation. When you click Calibrate in this panel, the recommended page opens.
    
    After you save your changes, click the Home button to return to the Q&A Calibration page.
    
    To address an Inaccurate response with a query of your own, use [Verified Query Curation in Tableau Next](https://www.tableau.com/products/new-features#item-107238). Describe your query in natural language and the agent translates it into a query, or start with an existing query in any format and the agent translates it and adjusts it to the required format.
    
    Each time you make adjustments for a calibration, retest the question to assess the resulting response. You can view the semantic query that is generated from the question. You may want to calibrate a question multiple times to get the response you expect.
    
    Click **Retest** to test the question again after calibration and evaluate if the change affected the answer.

A yellow warning icon next to a question name indicates that you verified the question previously, but the semantic model has changed since that time. You can retest the question to validate it again.

As you save and calibrate questions, ask the questions again using the agent in Q&A Calibration.

You can manage the list of questions at any time by sorting, filtering, deleting, or adding questions.

#### See Also

- [_Salesforce Help:_ Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&language=en_US)