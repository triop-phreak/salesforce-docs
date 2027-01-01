---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaa927f484ef1486767a2f61aaba2e3e3f9d92801f5c2a0bfcd1501af60de1a0
title: Build Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_questions_and_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_questions_and_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1af46af3bdfe9d977f36aa104dd8434d73e4c3c80d64df8b57c79dca54a81ff4
description: Define the specific criteria that will be used to score reps.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Build Assessment Questions

Define the specific criteria that will be used to score reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">Supported Editions for Workforce Engagement Management</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100152e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100152e60 ">To build assessment questions and forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100152e60 ">Quality Manager </td>

          </tr>
        </tbody>
      </table>

Before you begin creating assessment questions and assessment forms, ensure that you have the Quality Manager permission set group assigned. These steps don't require an admin permission.

1. Go to the **OmniScripts** tab and click the **Discovery Framework Assessment**.
2. Select Usage Type as **Quality Management** and **Save**.
3. Or go to the **Assessment Questions** tab, click **New**.
4. Click **New Assessment Questions**, and provide these details:
    
    - Name: A unique name.
    - Data Type: Format of the answer input (for example, Picklist, True/False).
    - Category: Functional grouping (for example, Compliance, Professionalism).
    - Question Text: The evaluation question.
    - Active: Checkbox to make the form/question available for use.
5. In the **Choice Scoring Options section**, configure the standard scored choices:
    
    - Choice 01: Enter **Yes** in **Value**, assign a score (for example, 10.00) in **Score**, specify the evaluation rule in **Select When**, and leave **Exclude in scoring** disabled.
    - Choice 02: Enter **No** in **Value**, assign a score (for example, 0.00) in Score, specify the evaluation rule in **Select When**, and leave **Exclude in scoring** disabled.
    - Click **\+ Add Choice** to define an unscored option, and configure the unscored choice parameters:
        
        - Value: Enter a choice label (for example, Not applicable).
        - Exclude in scoring: Enable the toggle switch.
        - Select When: Enter the situational rationale (for example, Customer disconnected the call before rep had a chance to thank the customer).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note When an unscored answer is selected during an evaluation, the question's point value is excluded from the category and overall form score denominators. For example, if a category has a maximum score of 50 and a 10-point question is marked Not Applicable, the category score is calculated out of 40.
6. Save the changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note Evaluation forms support only assessment questions that are Active and have the Score data type.